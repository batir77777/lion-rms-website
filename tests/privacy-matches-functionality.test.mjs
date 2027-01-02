// Director-approved change 2 January 2027: optional OpenAI measurement is the only
// allowed tracking integration. Keep the existing guard for all other code.

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function sourceFiles(dir) {
  const out = [];
  for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const rel = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...sourceFiles(rel));
    else if (/\.(tsx?|mjs|jsx?)$/.test(e.name)) out.push(rel);
  }
  return out;
}

const SOURCES = ["app", "components", "lib"].flatMap(sourceFiles);
const TRACKING = /document\.cookie|localStorage|sessionStorage|indexedDB|gtag\(|googletagmanager|google-analytics|@vercel\/analytics|@vercel\/speed-insights|plausible|fbq\(|connect\.facebook|hotjar|clarity\.ms|matomo|oaiq|bzrcdn\\.openai\\.com|bzr\\.openai\\.com/i;

describe("Privacy policy matches what the site does", () => {
  test("no unauthorised storage or tracking code outside the dedicated consent module", () => {
    const hits = [];
    for (const rel of SOURCES) {
      if (rel.replaceAll(path.sep, "/") === "lib/advertising-measurement.ts") continue;
      const text = fs.readFileSync(path.join(root, rel), "utf8");
      // Comments that explain why we do not do this are fine.
      const code = text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
      const m = code.match(TRACKING);
      if (m) hits.push(`${rel}: ${m[0]}`);
    }
    assert.deepEqual(
      hits,
      [],
      "Tracking or storage code was added. Update the privacy policy (sections 2, 3, 8, 10) and get the director's approval before merging."
    );
  });

  test("no tracking package is a dependency", () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
    const names = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
    const bad = names.filter((n) => /analytics|speed-insights|gtag|plausible|hotjar|segment|mixpanel|posthog/i.test(n));
    assert.deepEqual(bad, []);
  });

  test("the policy no longer claims analytics, analytics cookies or a booking system", () => {
    const src = fs.readFileSync(path.join(root, "app/privacy/page.tsx"), "utf8");
    assert.ok(!/Analytics cookies/i.test(src), "the policy still lists analytics cookies");
    assert.ok(!/\(via analytics\)/i.test(src), "the policy still lists analytics as a data source");
    assert.ok(!/analytics and cookies/i.test(src), "the policy still says analytics and cookies are collected");
    assert.ok(!/26 months/i.test(src), "the policy still has an analytics retention row");
    assert.ok(!/book a call or demo/i.test(src), "the policy still mentions a booking system");
  });

  test("the policy discloses optional advertising measurement and existing providers", () => {
    const src = fs.readFileSync(path.join(root, "app/privacy/page.tsx"), "utf8");
    assert.match(src, /only if you choose Allow measurement/);
    assert.match(src, /__oppref/);
    assert.match(src, /__obref/);
    assert.match(src, /180 days/);
    assert.match(src, /withdraw consent/);
    assert.match(src, /OpenAI/);
    assert.match(src, /Google Search Console/);
    assert.match(src, /Formspree/);
    assert.match(src, /Vercel/);
    assert.match(src, /Self-check data/);
  });
  test("retention periods are only stated where they are documented by the provider or the law", () => {
    const src = fs.readFileSync(path.join(root, "app/privacy/page.tsx"), "utf8");
    // The 12-month enquiry period was never an arrangement anyone had set up
    // or could verify, so it must not come back without a mechanism behind it.
    assert.ok(!/"12 months"/.test(src), "an unverified 12-month enquiry retention period is back");
    // Google documents 16 months of Search Console performance data.
    assert.match(src, /16 months, as set by Google/);
    // HMRC: company records are kept for 6 years from the end of the financial year.
    assert.match(src, /6 years from the end of the financial year/);
    assert.ok(!/7 years \(HMRC requirement\)/.test(src), "the HMRC period is 6 years, not 7");
  });
});
