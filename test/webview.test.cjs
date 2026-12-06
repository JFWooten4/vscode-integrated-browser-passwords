const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");

test("Lit recognizes dynamic attributes after spaces, tabs, and line breaks", () => {
  const bundle = readFileSync(
    path.join(__dirname, "../src/webview.js"),
    "utf8",
  );
  const start = bundle.indexOf("  Af = ");
  const end = bundle.indexOf("  By = ", start);
  assert.ok(start >= 0 && end > start);
  const lexer = runInNewContext(
    `const ${bundle.slice(start, end).trim().slice(0, -1)}; Hn;`,
  );

  for (const [whitespace, name] of [
    [" ", "type"],
    ["\t", "class"],
    ["\n  ", "aria-label"],
  ]) {
    lexer.lastIndex = 0;
    const match = lexer.exec(`${whitespace}${name}=`);
    assert.equal(match?.index, whitespace.length - 1);
    assert.equal(match?.[1], name);
  }
});
