// Browser integration test against the built Next.js site. All production-host
// and third-party requests are intercepted; it never contacts OpenAI or Formspree.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";
import puppeteer from "puppeteer-core";

const browserPath = [process.env.CHROME_PATH, process.env.CHROME_BIN, "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/opt/pw-browsers/chromium",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(p => p && existsSync(p));

async function freePort() {
  const socket = createServer();
  await new Promise((resolve, reject) => { socket.once("error", reject); socket.listen(0, "127.0.0.1", resolve); });
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  return port;
}
async function clickText(page, title) {
  await page.waitForFunction(t => [...document.querySelectorAll("button")].some(b => b.textContent.trim() === t && b.getClientRects().length), {}, title);
  await page.evaluate(t => [...document.querySelectorAll("button")].find(b => b.textContent.trim() === t && b.getClientRects().length).click(), title);
}
const MOCK_SDK = `
  (() => {
    const q = window.oaiq.q.slice();
    window.__adCommands = [];
    let granted = false;
    window.oaiq = (...args) => {
      window.__adCommands.push(args);
      if (args[0] === 'consent') {
        granted = args[1];
        if (!granted) for (const name of ['__oppref','__obref']) document.cookie=name+'=; Max-Age=0; Path=/; Secure';
      }
      if (args[0] === 'init' && granted) {
        document.cookie='__oppref=synthetic; Path=/; Secure';
        document.cookie='__obref=synthetic; Path=/; Secure';
      }
    };
    q.forEach(args => window.oaiq(...args));
  })();
`;

test("built browser: opt-in, rejection, enquiry success and withdrawal are isolated", { timeout: 150000 }, async t => {
  if (!browserPath) {
    assert.ok(!process.env.CI, "Chrome is required for the CI browser integration check");
    t.skip("Chrome not installed locally; set CHROME_PATH to run this check");
    return;
  }
  const port = await freePort();
  const local = "http://127.0.0.1:" + port;
  const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)], { stdio: "ignore" });
  t.after(() => { child.kill(); });
  let up = false;
  for (let i=0; i<50 && !up; i++) {
    try { up = (await fetch(local + "/contact")).ok; } catch { /* startup */ }
    if (!up) await delay(300);
  }
  assert.ok(up, "built site did not start");
  const browser = await puppeteer.launch({ executablePath: browserPath, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  t.after(() => browser.close());

  async function open(width) {
    const context = await browser.createBrowserContext();
    const page = await context.newPage();
    await page.setViewport({ width, height: width < 500 ? 800 : 900 });
    let sdkRequests = 0, formRequests = 0;
    await page.setRequestInterception(true);
    page.on("request", async request => {
      const url = new URL(request.url());
      try {
        if (url.hostname === "www.lionrms.uk") {
          const response = await fetch(local + url.pathname + url.search, { redirect: "manual" });
          const headers = Object.fromEntries(response.headers);
          for (const h of ["content-encoding","content-length","transfer-encoding","connection"]) delete headers[h];
          await request.respond({ status: response.status, headers, body: Buffer.from(await response.arrayBuffer()) });
        } else if (url.hostname === "bzrcdn.openai.com" && url.pathname === "/sdk/oaiq.min.js") {
          sdkRequests++;
          await request.respond({ status: 200, contentType: "application/javascript", body: MOCK_SDK });
        } else if (url.hostname === "formspree.io") {
          if (request.method() === "POST") formRequests++;
          await request.respond({ status: 200, contentType: "application/json",
            headers: { "access-control-allow-origin": "https://www.lionrms.uk", "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "accept, content-type" },
            body: '{"ok":true}' });
        } else { await request.abort(); }
      } catch { try { await request.abort(); } catch { /* already handled */ } }
    });
    await page.goto("https://www.lionrms.uk/contact", { waitUntil: "domcontentloaded" });
    await page.waitForSelector('section[aria-label="Advertising cookie choices"]', { visible: true });
    await page.waitForSelector("#contact-email", { visible: true });
    const bounds = await page.$eval('section[aria-label="Advertising cookie choices"]', el => {
      const r = el.getBoundingClientRect();
      return { left:r.left, right:r.right, top:r.top, bottom:r.bottom, w:innerWidth, h:innerHeight };
    });
    assert.ok(bounds.left >= 0 && bounds.right <= bounds.w && bounds.top >= 0 && bounds.bottom <= bounds.h, "consent panel fits viewport");
    assert.equal(sdkRequests, 0);
    return { page, context, counts: () => ({ sdkRequests, formRequests }) };
  }
  async function submit(page) {
    await page.type("#contact-name", "Synthetic smoke test");
    await page.type("#contact-email", "test@example.invalid");
    await page.type("#contact-message", "Synthetic browser test; intercepted.");
    await clickText(page, "Send enquiry");
    await page.waitForFunction(() => document.body.textContent.includes("Your enquiry has been sent."));
  }

  const denied = await open(375);
  await clickText(denied.page, "Reject optional cookies");
  await denied.page.waitForSelector('section[aria-label="Advertising cookie choices"]', { hidden: true });
  await submit(denied.page);
  assert.deepEqual(denied.counts(), { sdkRequests: 0, formRequests: 1 });
  await denied.context.close();

  const allowed = await open(1280);
  await clickText(allowed.page, "Allow measurement");
  await allowed.page.waitForFunction(() => window.__adCommands?.some(c => c[0] === "init"));
  assert.deepEqual(allowed.counts(), { sdkRequests: 1, formRequests: 0 });
  await submit(allowed.page);
  const measured = await allowed.page.evaluate(() => window.__adCommands.filter(c => c[0] === "measure"));
  assert.deepEqual(measured, [["measure", "lead_created", { type: "customer_action" }, { opt_out: true }]]);
  await clickText(allowed.page, "Advertising cookie settings");
  await clickText(allowed.page, "Reject optional cookies");
  const revoked = await allowed.page.evaluate(() => ({ cookies: document.cookie, last: window.__adCommands.at(-1) }));
  assert.deepEqual(revoked.last, ["consent", false]);
  assert.ok(!/__oppref=|__obref=/.test(revoked.cookies), "tracking cookies cleared on withdrawal");
  await allowed.page.reload({ waitUntil: "domcontentloaded" });
  await allowed.page.waitForSelector("#contact-email", { visible: true });
  await submit(allowed.page);
  assert.deepEqual(allowed.counts(), { sdkRequests: 1, formRequests: 2 });
  await allowed.context.close();
});
