const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");
const manifest = require("../package.json");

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
    Uri: { joinPath: path.join },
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
  const context = {
    extensionUri: "/synthetic-extension",
    subscriptions,
    secrets: {
      get: async () => undefined,
      delete: async () => {},
      store: async () => assert.fail("Vault setup should not remember the key"),
    },
    globalState: {
      setKeysForSync() {},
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
    assert.ok(settings.get("vault").data);
    assert.ok(!JSON.stringify(settings.get("vault")).includes(password));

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

function setupSyncTest(afterSettingUpdate = () => {}) {
  const settings = new Map();
  const rememberedKeys = new Map();
  const module = { exports: {} };
  const vscode = {
    EventEmitter,
    ConfigurationTarget: { Global: 1, Workspace: 2 },
    workspace: {
      getConfiguration: () => ({
        get: (key, fallback) => settings.get(key) ?? fallback,
        inspect: () => undefined,
        update: async (key, value) => {
          settings.set(key, value);
          await afterSettingUpdate();
        },
      }),
    },
    window: { createOutputChannel: () => ({ appendLine() {} }) },
  };

  runInNewContext(bundle + "\nmodule.exports = EncryptedVault;", {
    module,
    Buffer,
    URL,
    setTimeout,
    clearTimeout,
    require: (id) => (id === "vscode" ? vscode : require(id)),
  });

  const context = {
    secrets: {
      get: async (id) => rememberedKeys.get(id),
      store: async (id, key) => rememberedKeys.set(id, key),
      delete: async (id) => rememberedKeys.delete(id),
    },
  };

  return { create: () => new module.exports(context), settings, rememberedKeys };
}

test("syncing another vault deletes only the superseded remembered key", async (t) => {
  const { create, settings, rememberedKeys } = setupSyncTest();
  const replacement = create();
  t.after(() => replacement.dispose());
  await replacement.createVault("synthetic replacement passphrase", true);
  const incoming = settings.get("vault");
  const [incomingKeyId] = rememberedKeys.keys();
  settings.delete("vault");

  const active = create();
  t.after(() => active.dispose());
  await active.createVault("synthetic active passphrase", true);
  assert.equal(rememberedKeys.size, 2);

  settings.set("vault", incoming);
  await active.reloadFromSettings();

  assert.equal(active.status(), "locked");
  assert.deepEqual([...rememberedKeys.keys()], [incomingKeyId]);
});

test("syncing a reset deletes the previous remembered key", async (t) => {
  const { create, settings, rememberedKeys } = setupSyncTest();
  const vault = create();
  t.after(() => vault.dispose());
  await vault.createVault("synthetic reset passphrase", true);
  settings.delete("vault");

  await vault.reloadFromSettings();

  assert.equal(vault.status(), "setup");
  assert.equal(rememberedKeys.size, 0);
});

test("syncing an update to the same vault preserves its remembered key", async (t) => {
  const { create, settings, rememberedKeys } = setupSyncTest();
  const vault = create();
  t.after(() => vault.dispose());
  await vault.createVault("synthetic updated passphrase", true);
  const previousVersion = settings.get("vault");
  await vault.saveEntries([{ id: "new-entry", name: "Example" }]);
  assert.equal(vault.getState().entries.length, 1);

  settings.set("vault", previousVersion);
  await vault.reloadFromSettings();

  assert.equal(vault.status(), "unlocked");
  assert.equal(vault.getState().entries.length, 0);
  assert.equal(rememberedKeys.size, 1);
});

test("a sync reset during master password rotation cannot save the retired key", async (t) => {
  const writeStarted = Promise.withResolvers();
  const resumeWrite = Promise.withResolvers();
  let pauseWrites = false;
  const { create, settings, rememberedKeys } = setupSyncTest(async () => {
    if (!pauseWrites) return;
    writeStarted.resolve();
    await resumeWrite.promise;
  });
  const vault = create();
  t.after(() => vault.dispose());
  await vault.createVault("synthetic initial passphrase", true);
  await vault.changeMasterPassword(
    "synthetic initial passphrase",
    "synthetic updated passphrase",
  );
  assert.equal(rememberedKeys.size, 1);

  pauseWrites = true;
  const changingPassword = vault.changeMasterPassword(
    "synthetic updated passphrase",
    "synthetic replacement passphrase",
  );
  try {
    await writeStarted.promise;
    settings.delete("vault");
    await vault.reloadFromSettings();
  } finally {
    resumeWrite.resolve();
  }
  await changingPassword;

  assert.equal(vault.status(), "setup");
  assert.equal(rememberedKeys.size, 0);
});
