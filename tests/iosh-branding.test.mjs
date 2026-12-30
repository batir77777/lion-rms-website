// IOSH Managing Safely® training section — branding and claims guards.
//
// The section is built under IOSH's Training Provider Agreement and Handbook.
// These tests lock the decisions that are easy to undo by accident:
//   - the Approved Centre Number and IOSH logo render only when IOSH has
//     supplied BOTH, never as a placeholder, and only on the course page;
//   - the registered mark is written correctly everywhere the course is named;
//   - no unsupported accreditation wording, price, date or delivery claim
//     reaches the built training pages.
// See lib/training.ts for the rules and the list of what is outstanding.

import { test, describe, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { ONLINE_COURSES } from "../lib/online-courses.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const outDir = path.join(repoRoot, ".next/server/app");

const builtPages = (dir = outDir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) builtPages(full, out);
    else if (e.name.endsWith(".html")) out.push(full);
  }
  return out;
};
const html = (route) => fs.readFileSync(path.join(outDir, `${route}.html`), "utf8");
const visibleText = (h) =>
  h.replace(/<!--[\s\S]*?-->/g, "").replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ");

const COURSE = "training/iosh-managing-safely";
const TRAINING_ROUTES = ["training", COURSE];

before(() => {
  if (!fs.existsSync(outDir)) throw new Error("run `npm run build` before this suite — it asserts on built HTML");
});

describe("Approved Centre branding is configured as a pair, or not at all", () => {
  test("the number and the logo are both set or both null", async () => {
    const { IOSH_BRANDING } = await import("../lib/training.ts");
    assert.equal(Boolean(IOSH_BRANDING.approvedCentreNumber), Boolean(IOSH_BRANDING.logo));
  });

  test("a configured logo lives under public/img/iosh and exists on disk", async () => {
    const { IOSH_BRANDING } = await import("../lib/training.ts");
    if (!IOSH_BRANDING.logo) return;
    assert.match(IOSH_BRANDING.logo.src, /^\/img\/iosh\//);
    assert.ok(fs.existsSync(path.join(repoRoot, "public", IOSH_BRANDING.logo.src)), "configured logo file is missing");
  });

  test("no IOSH-named asset exists in /public outside img/iosh (no redrawn or look-alike logo)", () => {
    const found = [];
    const walk = (dir) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, e.name);
        const rel = path.relative(path.join(repoRoot, "public"), full).split(path.sep).join("/");
        if (e.isDirectory()) {
          if (rel === "pagefind") continue;
          walk(full);
        } else if (/iosh/i.test(e.name) && !rel.startsWith("img/iosh/")) found.push(rel);
      }
    };
    walk(path.join(repoRoot, "public"));
    assert.deepEqual(found, []);
  });

  test("while unconfigured, 'IOSH Approved Centre' and 'Approved Centre Number' appear on no built page", async () => {
    const { IOSH_BRANDING } = await import("../lib/training.ts");
    if (IOSH_BRANDING.approvedCentreNumber) return;
    for (const file of builtPages()) {
      const text = fs.readFileSync(file, "utf8");
      assert.ok(!/Approved Centre/i.test(text), `${path.relative(repoRoot, file)} mentions an Approved Centre before IOSH has issued the number`);
    }
  });

  test("the IOSH image never appears outside the course page", async () => {
    const { IOSH_BRANDING } = await import("../lib/training.ts");
    if (!IOSH_BRANDING.logo) return;
    const name = path.basename(IOSH_BRANDING.logo.src);
    for (const file of builtPages()) {
      const rel = path.relative(outDir, file).split(path.sep).join("/");
      if (rel === `${COURSE}.html`) continue;
      assert.ok(!fs.readFileSync(file, "utf8").includes(name), `${rel} shows the IOSH logo; it is for the course page only`);
    }
  });
});

describe("Terminology and claims", () => {
  test("every mention of the course carries the registered mark, on every built page", () => {
    for (const file of builtPages()) {
      const text = fs.readFileSync(file, "utf8");
      const bad = text.match(/Managing Safely(?!®)/g);
      assert.equal(bad, null, `${path.relative(repoRoot, file)} writes "Managing Safely" without ®`);
    }
  });

  test("no unsupported accreditation wording on the training pages", () => {
    const banned = [/accredit/i, /\bIOSH[- ]approved\b(?! Centre)/i, /\bapproved (training )?provider\b/i, /licen[cs]ed/i, /\bcertified\b/i, /\bIOSH[- ]certified\b/i];
    for (const route of TRAINING_ROUTES) {
      const text = visibleText(html(route));
      for (const re of banned) assert.ok(!re.test(text), `${route} matches ${re}`);
    }
  });

  test("no price, date, duration or same-day claim is invented on the training pages", () => {
    const banned = [/£\s?\d/, /\b\d+\s?(day|days|hour|hours)\b/i, /same[- ]day/i, /\b(January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d\b/];
    // The director asked on 29 December 2026 for our own online courses to show
    // their prices on /training. Only those cards may, and only the real prices.
    // Private people can buy since 30 December 2026, so the price with VAT is there too.
    const cards = ONLINE_COURSES.map((c) => `£${c.price} plus VAT a person (£${(c.price * 120) / 100} including VAT)`);
    for (const route of TRAINING_ROUTES) {
      let text = visibleText(html(route)).replace(/\s+/g, " ").replace(/£ (?=\d)/g, "£");
      if (route === "training") for (const c of cards) { assert.ok(text.includes(c), `${route} is missing ${c}`); text = text.replace(c, " "); }
      for (const re of banned) assert.ok(!re.test(text), `${route} matches ${re}`);
    }
  });

  test("the course page states that IOSH, not Lion RMS, sets content and assessment", () => {
    assert.match(visibleText(html(COURSE)), /set by IOSH/);
  });
});

describe("Metadata, structured data and the enquiry route", () => {
  test("canonical URLs, titles and the Course, FAQPage and BreadcrumbList schemas are present", () => {
    const h = html(COURSE);
    assert.match(h, /<link rel="canonical" href="https:\/\/www\.lionrms\.uk\/training\/iosh-managing-safely"/);
    assert.match(h, /<title>IOSH Managing Safely® Training, Online (?:&amp;|&) London \| Lion (?:Risk Management Solutions|RMS)<\/title>/);
    for (const type of ["Course", "FAQPage", "BreadcrumbList"]) assert.ok(h.includes(`"@type":"${type}"`), `missing ${type}`);
    const idx = html("training");
    assert.match(idx, /<link rel="canonical" href="https:\/\/www\.lionrms\.uk\/training"/);
  });

  test("the Course schema carries no offer, price, instance, rating or accreditation claim", () => {
    const m = html(COURSE).match(/<script type="application\/ld\+json">(\{[^<]*"@type":"Course"[^<]*)<\/script>/);
    assert.ok(m, "Course JSON-LD not found");
    for (const key of ["offers", "price", "hasCourseInstance", "aggregateRating", "review", "educationalCredentialAwarded", "accreditation"]) {
      assert.ok(!m[1].includes(`"${key}"`), `Course JSON-LD contains ${key}`);
    }
  });

  test("both pages are in the sitemap and enquiry links use the existing contact form preset", async () => {
    const sitemap = (await import("../app/sitemap.ts")).default;
    const urls = sitemap().map((e) => e.url);
    assert.ok(urls.includes("https://www.lionrms.uk/training"));
    assert.ok(urls.includes("https://www.lionrms.uk/training/iosh-managing-safely"));
    assert.ok(html(COURSE).includes('href="/contact?service=iosh-managing-safely"'));
    const form = fs.readFileSync(path.join(repoRoot, "components/ContactForm.tsx"), "utf8");
    assert.match(form, /"iosh-managing-safely": "Enquire about IOSH Managing Safely®"/);
    assert.match(form, /<option value="iosh-managing-safely">/);
  });

  test("the course is reachable from the header, the homepage and the consultancy and training pages", () => {
    const link = 'href="/training/iosh-managing-safely"';
    for (const route of ["index", "services/health-safety", "services/construction-health-safety", "services/health-safety-training", "training"]) {
      assert.ok(html(route).includes(link), `${route} does not link to the IOSH course page`);
    }
    assert.ok(html("index").includes('href="/training"'), "the header does not link to /training");
  });
});

// ---------------------------------------------------------------------------
// Added with the 14 December 2026 review: branding is now ACTIVE (provider 4891),
// delivery formats are stated, and the section stays UK-only.
// ---------------------------------------------------------------------------
import crypto from "node:crypto";

describe("Approved Centre 4891 branding is active and correct", () => {
  test("the logo on disk is byte-identical to the PNG IOSH supplied (SHA-256)", async () => {
    const { IOSH_BRANDING } = await import("../lib/training.ts");
    assert.equal(IOSH_BRANDING.approvedCentreNumber, "4891");
    const file = path.join(repoRoot, "public", IOSH_BRANDING.logo.src);
    const sha = crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
    assert.equal(sha, "beb2fead671cd3019eff187fb0fe46cdece8a989ae293d73e8e27c36edc34308");
    assert.deepEqual([IOSH_BRANDING.logo.width, IOSH_BRANDING.logo.height], [416, 574]);
  });

  test("the course page shows the 4891 logo and number; no other built page does", () => {
    const course = html(COURSE);
    assert.ok(course.includes("4891-approved-training-provider"), "logo missing on the course page");
    assert.match(visibleText(course), /Approved Centre Number: 4891/);
    for (const file of builtPages()) {
      const rel = path.relative(outDir, file).split(path.sep).join("/");
      if (rel === `${COURSE}.html`) continue;
      assert.ok(!fs.readFileSync(file, "utf8").includes("4891-approved-training-provider"), `${rel} shows the logo`);
    }
  });
});

describe("UK scope and verified delivery facts", () => {
  test("the course page states classroom and live tutor-led online delivery", () => {
    const text = visibleText(html(COURSE));
    assert.match(text, /[Cc]lassroom/);
    assert.match(text, /live tutor-led online/);
    assert.match(text, /equivalent of three days/);
  });

  test("no international, overseas, translated or Uzbekistan wording on the training pages", () => {
    for (const route of TRAINING_ROUTES) {
      const text = visibleText(html(route));
      for (const re of [/uzbek/i, /tashkent/i, /international/i, /overseas/i, /worldwide/i, /translat/i, /russian/i, /\bEBRD\b/]) {
        assert.ok(!re.test(text), `${route} matches ${re}`);
      }
    }
  });

  test("no certificate-expiry claim until the IOSH brochure and website wording are reconciled", () => {
    for (const route of TRAINING_ROUTES) {
      assert.ok(!/does not expire|never expires|valid for life/i.test(visibleText(html(route))), `${route} makes an expiry claim`);
    }
  });
});
