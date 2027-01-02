import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

async function setup(hostname = "www.lionrms.uk", initial = null) {
  let stored = initial;
  const scripts = [];
  const writes = [];
  globalThis.window = {
    location: { protocol: "https:", hostname },
    localStorage: {
      getItem: () => stored,
      setItem: (_, value) => { stored = value; },
      removeItem: () => { stored = null; },
    },
    dispatchEvent() {},
  };
  globalThis.document = {
    head: { appendChild: (script) => scripts.push(script) },
    createElement: () => ({}),
    get cookie() { return "__oppref=old; __obref=old"; },
    set cookie(value) { writes.push(value); },
  };
  const api = await import("../lib/advertising-measurement.ts?test=" + Math.random());
  return { api, scripts, writes, commands: () => globalThis.window.oaiq?.q ?? [] };
}

test("no choice or rejection does not load the pixel or measure leads", async () => {
  const { api, scripts, commands } = await setup();
  api.syncAdvertisingPixel();
  api.measureSuccessfulEnquiry();
  api.setAdvertisingChoice("deny");
  api.measureSuccessfulEnquiry();
  assert.equal(scripts.length, 0);
  assert.deepEqual(commands(), []);
});

test("allow loads once, initializes without debug and measures only an explicit successful lead", async () => {
  const { api, scripts, commands } = await setup();
  api.setAdvertisingChoice("allow");
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, "https://bzrcdn.openai.com/sdk/oaiq.min.js");
  assert.equal(commands().filter(c => c[0] === "measure").length, 0);
  api.measureSuccessfulEnquiry();
  assert.equal(scripts.length, 1);
  assert.equal(commands().filter(c => c[0] === "init").length, 1);
  assert.deepEqual(commands().filter(c => c[0] === "measure"), [
    ["measure", "lead_created", { type: "customer_action" }, { opt_out: true }],
  ]);
});

test("withdrawal clears pending measurement, deletes known cookies and blocks calls", async () => {
  const { api, commands, writes } = await setup();
  api.setAdvertisingChoice("allow");
  api.measureSuccessfulEnquiry();
  api.setAdvertisingChoice("deny");
  api.measureSuccessfulEnquiry();
  assert.deepEqual(commands(), [["consent", false]]);
  assert.ok(writes.some(s => s.startsWith("__oppref=;")));
  assert.ok(writes.some(s => s.startsWith("__obref=;")));
});

test("expired or invalid consent, and preview hosts, do not load SDK", async () => {
  const a = await setup("www.lionrms.uk", JSON.stringify({ choice: "allow", expires: Date.now()-1 }));
  a.api.syncAdvertisingPixel();
  assert.equal(a.scripts.length, 0);
  assert.equal(window.localStorage.getItem("lionrms-ads-consent-v1"), null);
  const b = await setup("preview.vercel.app");
  b.api.setAdvertisingChoice("allow");
  b.api.measureSuccessfulEnquiry();
  assert.equal(b.scripts.length, 0);
});

test("storage error cannot override a denial with an earlier saved allowance", async () => {
  const { api, commands } = await setup("www.lionrms.uk", JSON.stringify({ choice: "allow", expires: Date.now()+10000 }));
  api.syncAdvertisingPixel();
  window.localStorage.setItem = () => { throw Error("blocked"); };
  api.setAdvertisingChoice("deny");
  assert.equal(api.readAdvertisingChoice(), "deny");
  assert.equal(window.localStorage.getItem("lionrms-ads-consent-v1"), null);
  api.measureSuccessfulEnquiry();
  assert.deepEqual(commands(), [["consent", false]]);
});

test("contact form only calls measurement after success, not validation or failure", () => {
  const src = fs.readFileSync(new URL("../components/ContactForm.tsx", import.meta.url), "utf8");
  assert.match(src, /if \(res\.ok\) \{\s*if \(!String\(new FormData\(form\)\.get\("_gotcha"\) \|\| ""\)\) measureSuccessfulEnquiry\(\);/);
  assert.equal((src.match(/measureSuccessfulEnquiry\(\)/g) ?? []).length, 1);
});
