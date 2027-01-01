const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");
const manifest = require("../package.json");
const crypto = require("node:crypto");
const VAULT = "reconstructedBrowserPasswords.localVault";
const BACKUPS = "reconstructedBrowserPasswords.localBackups";
const LEGACY_BACKUPS = "reconstructedBrowserPasswords.backups";

const bundle = readFileSync(
  path.join(__dirname, "../src/extension.js"),
  "utf8",
);

class EventEmitter {
  listeners = new Set();
  event = (listener) => {
    this.listeners.add(listener);
    return { dispose: () => this.listeners.delete(listener) };
  };
  fire(value) {
    for (const listener of this.listeners) listener(value);
  }
  dispose() {
    this.listeners.clear();
  }
}

test("the build excludes the integrated browser bridge", () => {
  assert.equal(manifest.enabledApiProposals, undefined);
  assert.match(manifest.main, /^\.\/src\//);
  assert.doesNotMatch(
    bundle,
    /Runtime\.addBinding|bindingCalled|createCDPSession|__ibp_send|navigator\.credentials/,
  );
});

test("the activated extension creates, locks and reopens an isolated vault", async () => {
  const settings = new Map();
  const providers = new Map();
  const subscriptions = [];
  const views = new Map();
  const browserCommands = [];
  const inertDisposable = { dispose() {} };
  const module = { exports: {} };

  const vscode = {
    EventEmitter,
    ConfigurationTarget: { Global: 1, Workspace: 2 },
    Uri: { joinPath: path.posix.join },
    workspace: {
      getConfiguration(namespace) {
        assert.equal(namespace, "reconstructedBrowserPasswords");
        return {
          get: (key, fallback) => settings.get(key) ?? fallback,
          inspect: () => undefined,
          update: async (key, value) => settings.set(key, value),
        };
      },
      onDidChangeConfiguration: () => inertDisposable,
    },
    window: {
      createOutputChannel: () => ({ appendLine() {} }),
      registerWebviewViewProvider(id, provider) {
        providers.set(id, provider);
        return inertDisposable;
      },
      registerTreeDataProvider(id, provider) {
        views.set(id, provider);
        return inertDisposable;
      },
      showErrorMessage: (message) => assert.fail(message),
    },
    commands: {
      registerCommand: () => inertDisposable,
      async executeCommand(command, args) {
        browserCommands.push({ command, url: args.url });
      },
    },
  };

  runInNewContext(bundle, {
    module,
    Buffer,
    URL,
    setTimeout,
    clearTimeout,
    require: (id) => (id === "vscode" ? vscode : require(id)),
  });

  const backupState = new Map();
  const secrets = new Map();
  const secretEvents = new EventEmitter();
  const context = {
    extensionUri: "/synthetic-extension",
    subscriptions,
    secrets: {
      get: async (key) => secrets.get(key),
      delete: async (key) => secrets.delete(key),
      store: async (key, value) => {
        assert.ok([VAULT, BACKUPS].includes(key), "Vault setup should not remember the key");
        secrets.set(key, value);
      },
      onDidChange: secretEvents.event,
    },
    globalState: {
      setKeysForSync(keys) { assert.equal(keys.length, 0); },
      get: (key) => backupState.get(key),
      update: async (key, value) => backupState.set(key, value),
    },
  };
  const viewListeners = new EventEmitter();
  let latestState;
  const webview = {
    cspSource: "vscode-webview:",
    asWebviewUri: (uri) => uri,
    onDidReceiveMessage: () => inertDisposable,
    postMessage(message) {
      if (message.type === "state") latestState = message.state;
      if (message.type === "unlockError") assert.fail(message.message);
    },
  };

  try {
    await module.exports.activate(context);
    assert.equal(views.size, 2);
    const provider = providers.get("reconstructedBrowserPasswords.passwordsView");
    assert.ok(provider);
    provider.resolveWebviewView({ webview, onDidDispose: viewListeners.event });
    assert.match(webview.html, /synthetic-extension\/src\/webview\.js/);
    assert.equal(webview.options.localResourceRoots[0], "/synthetic-extension/src");

    await provider.handleMessage({ type: "ready" });
    assert.equal(latestState.status, "setup");

    const masterPassword = "synthetic test password";
    const password = "synthetic entry value";
    await provider.handleMessage({ type: "createVault", masterPassword });
    await provider.handleMessage({
      type: "saveEntries",
      entries: [{ id: "test-entry", name: "Example", password }],
    });
    assert.equal(latestState.entries[0].password, password);
    await provider.handleMessage({
      type: "openInBrowser",
      url: "example.com/sign-in",
    });
    await provider.handleMessage({
      type: "openInBrowser",
      url: "file:///tmp/example",
    });
    assert.deepEqual(browserCommands, [
      {
        command: "workbench.action.browser.open",
        url: "https://example.com/sign-in",
      },
    ]);
    assert.equal(settings.has("vault"), false);
    assert.equal(JSON.parse(secrets.get(VAULT)).n, 131072);
    assert.ok(!secrets.get(VAULT).includes(password));

    await provider.handleMessage({ type: "lock" });
    assert.equal(latestState.status, "locked");
    assert.equal(latestState.entries, undefined);

    await provider.handleMessage({
      type: "unlock",
      masterPassword,
      remember: false,
    });
    assert.equal(latestState.entries[0].password, password);
  } finally {
    viewListeners.fire();
    for (const subscription of subscriptions) subscription.dispose();
  }
});


function fixture(data = { version: 1, entries: [{ id: "entry", name: "Synthetic", password: "fixture-password" }], folders: ["Synthetic folder"] }) {
  const password = "synthetic master passphrase";
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.scryptSync(password.normalize("NFKC"), salt, 32, { N: 16384, r: 8, p: 1 });
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify(data)), cipher.final()]);
  return {
    password, key: key.toString("base64"), data,
    encrypted: {
      v: 1, kdf: "scrypt", salt: salt.toString("base64"), n: 16384, r: 8, p: 1,
      iv: iv.toString("base64"), data: ciphertext.toString("base64"), tag: cipher.getAuthTag().toString("base64"),
    },
  };
}

function setupStorageTest() {
  const settings = new Map();
  const secrets = new Map();
  const globalState = new Map();
  let failWrite = false;
  let failReadback = false;
  let failCleanup = false;
  let afterStore = async () => {};
  const module = { exports: {} };
  const vscode = {
    EventEmitter,
    ConfigurationTarget: { Global: 1, Workspace: 2 },
    workspace: {
      getConfiguration: () => ({
        get: (key, fallback) => settings.get(key) ?? fallback,
        inspect: (key) => ({ globalValue: settings.get(key) }),
        update: async (key, value, target) => {
          assert.equal(target, 1);
          assert.equal(value, undefined, "never persist ciphertext in settings");
          if (failCleanup) throw new Error("synthetic cleanup failure");
          settings.delete(key);
        },
      }),
    },
    window: { createOutputChannel: () => ({ appendLine() {} }) },
  };
  runInNewContext(bundle + "\nmodule.exports = { EncryptedVault, Backups: ye };", {
    module, Buffer, URL, setTimeout, clearTimeout,
    require: (id) => (id === "vscode" ? vscode : require(id)),
  });
  const context = {
    secrets: {
      get: async (id) => failReadback && id === VAULT && secrets.has(id) ? undefined : secrets.get(id),
      store: async (id, value) => {
        if (failWrite) throw new Error("synthetic write failure");
        secrets.set(id, value);
        await afterStore(id);
      },
      delete: async (id) => secrets.delete(id),
    },
    globalState: {
      setKeysForSync: (keys) => assert.equal(keys.length, 0),
      get: (id) => globalState.get(id),
      update: async (id, value) => {
        assert.equal(value, undefined);
        if (failCleanup) throw new Error("synthetic cleanup failure");
        globalState.delete(id);
      },
    },
  };
  return {
    create: () => new module.exports.EncryptedVault(context),
    backups: () => new module.exports.Backups(context),
    settings, secrets, globalState,
    failWrite: (value) => { failWrite = value; },
    failReadback: (value) => { failReadback = value; },
    failCleanup: (value) => { failCleanup = value; },
    afterStore: (hook) => { afterStore = hook; },
  };
}

test("legacy settings migrate only after verified durable storage, upgrade on unlock, and reopen", async (t) => {
  const { encrypted, password, data } = fixture();
  const env = setupStorageTest();
  env.settings.set("vault", encrypted);
  const vault = env.create();
  t.after(() => vault.dispose());
  env.failWrite(true);
  await assert.rejects(vault.initialise(), /storage write/);
  assert.equal(env.settings.get("vault"), encrypted);
  env.failWrite(false);
  env.failReadback(true);
  await assert.rejects(vault.initialise(), /storage write/);
  assert.equal(env.settings.get("vault"), encrypted);
  env.failReadback(false);
  env.failCleanup(true);
  await assert.rejects(vault.initialise(), /cleanup failure/);
  assert.equal(env.settings.get("vault"), encrypted);
  assert.deepEqual(JSON.parse(env.secrets.get(VAULT)), encrypted);
  env.failCleanup(false);
  await vault.initialise();
  assert.equal(env.settings.has("vault"), false);
  assert.equal(vault.status(), "locked");
  await assert.rejects(vault.unlock("wrong password", false), /Incorrect/);
  assert.deepEqual(JSON.parse(env.secrets.get(VAULT)), encrypted);
  env.failWrite(true);
  await assert.rejects(vault.unlock(password, false), /storage write/);
  assert.equal(vault.status(), "locked");
  assert.deepEqual(JSON.parse(env.secrets.get(VAULT)), encrypted);
  env.failWrite(false);
  await vault.unlock(password, false);
  const upgraded = JSON.parse(env.secrets.get(VAULT));
  assert.equal(upgraded.n, 131072);
  assert.notEqual(upgraded.salt, encrypted.salt);
  assert.equal(vault.getState().entries[0].password, data.entries[0].password);
  await vault.lock();
  const reopened = env.create();
  t.after(() => reopened.dispose());
  await reopened.initialise();
  await reopened.unlock(password, false);
  assert.equal(reopened.getState().entries[0].password, data.entries[0].password);
  assert.equal(reopened.getState().folders[0], data.folders[0]);
});

test("conflicting vaults and malformed input are retained", async (t) => {
  const env = setupStorageTest();
  const local = fixture().encrypted;
  const legacy = fixture().encrypted;
  env.settings.set("vault", legacy);
  env.secrets.set(VAULT, JSON.stringify(local));
  const vault = env.create();
  t.after(() => vault.dispose());
  await assert.rejects(vault.initialise(), /both were preserved/);
  assert.equal(env.settings.get("vault"), legacy);
  assert.deepEqual(JSON.parse(env.secrets.get(VAULT)), local);
  env.secrets.delete(VAULT);
  env.settings.set("vault", { ...legacy, n: 2 ** 30 });
  await assert.rejects(vault.initialise(), /unrecognised/);
  assert.ok(env.settings.has("vault"));
});

test("a remembered legacy key remains usable without relabeling its KDF; explicit unlock upgrades", async (t) => {
  const { encrypted, key, password } = fixture();
  const env = setupStorageTest();
  env.settings.set("vault", encrypted);
  const keyId = `reconstructedBrowserPasswords.vaultKey:${encrypted.salt}`;
  env.secrets.set(keyId, key);
  const vault = env.create();
  t.after(() => vault.dispose());
  await vault.initialise();
  assert.equal(vault.status(), "unlocked");
  await vault.saveEntries([{ id: "second", name: "Synthetic addition" }]);
  assert.equal(JSON.parse(env.secrets.get(VAULT)).n, 16384);
  await vault.lock();
  await vault.unlock(password, true);
  assert.equal(JSON.parse(env.secrets.get(VAULT)).n, 131072);
  assert.equal(env.secrets.has(keyId), false);
  assert.equal(vault.getState().entries[0].id, "second");
});

test("backup migration retains encrypted history, fails safely, and restores old-format backups", async (t) => {
  const { encrypted, password } = fixture();
  const env = setupStorageTest();
  const original = [{ id: "backup", takenAt: 1, entryCount: 1, vault: encrypted }];
  env.globalState.set(LEGACY_BACKUPS, original);
  const backups = env.backups();
  t.after(() => backups.dispose());
  env.failWrite(true);
  await assert.rejects(backups.initialise(), /storage write/);
  assert.equal(env.globalState.get(LEGACY_BACKUPS), original);
  env.failWrite(false);
  env.failCleanup(true);
  await assert.rejects(backups.initialise(), /cleanup failure/);
  assert.equal(env.globalState.get(LEGACY_BACKUPS), original);
  env.failCleanup(false);
  await backups.initialise();
  assert.equal(env.globalState.has(LEGACY_BACKUPS), false);
  assert.deepEqual(JSON.parse(env.secrets.get(BACKUPS)), original);
  const vault = env.create();
  t.after(() => vault.dispose());
  await vault.initialise();
  await vault.restoreFrom(backups.get("backup").vault, password);
  assert.equal(JSON.parse(env.secrets.get(VAULT)).n, 131072);
  assert.equal(vault.getState().entries[0].id, "entry");
});

test("a storage failure during rotation or restore does not discard the previous vault", async (t) => {
  const env = setupStorageTest();
  const vault = env.create();
  t.after(() => vault.dispose());
  await vault.initialise();
  await vault.createVault("synthetic existing passphrase", true);
  const previous = env.secrets.get(VAULT);
  env.failWrite(true);
  await assert.rejects(vault.changeMasterPassword("synthetic existing passphrase", "synthetic next passphrase"), /storage write/);
  const { encrypted, password } = fixture();
  await assert.rejects(vault.restoreFrom(encrypted, password), /storage write/);
  assert.equal(env.secrets.get(VAULT), previous);
  assert.equal(vault.status(), "unlocked");
  env.failWrite(false);
  await vault.lock();
  await vault.unlock("synthetic existing passphrase", false);
  assert.equal(vault.status(), "unlocked");
});

test("replacement or removal of local storage retires only the previous remembered key", async (t) => {
  const env = setupStorageTest();
  const first = fixture();
  const second = fixture();
  const keyId = (value) => `reconstructedBrowserPasswords.vaultKey:${value.salt}`;
  env.secrets.set(VAULT, JSON.stringify(first.encrypted));
  env.secrets.set(keyId(first.encrypted), first.key);
  env.secrets.set(keyId(second.encrypted), second.key);
  const vault = env.create();
  t.after(() => vault.dispose());
  await vault.initialise();
  assert.equal(vault.status(), "unlocked");
  env.secrets.set(VAULT, JSON.stringify(second.encrypted));
  await vault.reloadFromStorage();
  assert.equal(vault.status(), "locked");
  assert.equal(env.secrets.has(keyId(first.encrypted)), false);
  assert.equal(env.secrets.has(keyId(second.encrypted)), true);
  env.secrets.delete(VAULT);
  await vault.reloadFromStorage();
  assert.equal(vault.status(), "setup");
  assert.equal(env.secrets.has(keyId(second.encrypted)), false);
});

test("a same-key revision is readable and preserves remembered key", async (t) => {
  const env = setupStorageTest();
  const vault = env.create();
  t.after(() => vault.dispose());
  await vault.initialise();
  await vault.createVault("synthetic local passphrase", true);
  const previous = env.secrets.get(VAULT);
  await vault.saveEntries([{ id: "example", name: "Example" }]);
  assert.equal(vault.getState().entries.length, 1);
  env.secrets.set(VAULT, previous);
  await vault.reloadFromStorage();
  assert.equal(vault.status(), "unlocked");
  assert.equal(vault.getState().entries.length, 0);
  assert.equal(env.secrets.has(`reconstructedBrowserPasswords.vaultKey:${JSON.parse(previous).salt}`), true);
});

test("a local reset during rotation prevents saving the retired key", async (t) => {
  const env = setupStorageTest();
  const vault = env.create();
  t.after(() => vault.dispose());
  await vault.initialise();
  await vault.createVault("synthetic initial passphrase", true);
  env.afterStore(async (id) => {
    if (id !== VAULT) return;
    env.secrets.delete(VAULT);
    await vault.reloadFromStorage();
  });
  await assert.rejects(vault.changeMasterPassword("synthetic initial passphrase", "synthetic next passphrase"), /storage write/);
  assert.equal(vault.status(), "setup");
  assert.equal(env.secrets.size, 0);
});

test("consecutive automatic backups are not lost while their asynchronous writes overlap", async (t) => {
  const env = setupStorageTest();
  const backups = env.backups();
  t.after(() => backups.dispose());
  await backups.initialise();
  const first = fixture().encrypted;
  const second = fixture().encrypted;
  await Promise.all([backups.add(first, 1), backups.add(second, 2)]);
  assert.equal(JSON.parse(env.secrets.get(BACKUPS)).length, 2);
  assert.equal(env.globalState.size, 0);
});

test("the legacy vault setting is deprecated, explicitly ignored by sync, and never written to settings", () => {
  const property = manifest.contributes.configuration.properties["reconstructedBrowserPasswords.vault"];
  assert.equal(property.ignoreSync, true);
  assert.ok(property.deprecationMessage);
  assert.equal([...bundle.matchAll(/\.update\(b\.vault,\s*([^,]+),/g)].map((match) => match[1].trim()).join(","), "undefined");
});

test("vault and backup storage cannot fall back to syncing or persist ciphertext in legacy settings", () => {
  const settingWrites = [...bundle.matchAll(/\.update\(b\.vault,\s*([^,]+),/g)];
  assert.deepEqual(settingWrites.map((match) => match[1].trim()), ["undefined"]);
  const globalStateWrites = [...bundle.matchAll(/\.globalState\.update\(([^,]+),\s*([^,)]+)/g)];
  assert.deepEqual(globalStateWrites.map((match) => [match[1].trim(), match[2].trim()]), [["Je", "undefined"]]);
  const syncRegistrations = [...bundle.matchAll(/\.setKeysForSync\(([^)]*)\)/g)];
  assert.deepEqual(syncRegistrations.map((match) => match[1].trim()), ["[]"]);
  assert.match(bundle, /writeSecretJson\(this\.context, vaultStorageKey, e\)/);
  assert.match(bundle, /writeSecretJson\(this\.context, localBackupKey, next\)/);
});
