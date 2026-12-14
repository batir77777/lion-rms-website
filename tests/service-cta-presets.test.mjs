// A service page's primary button may deep-link into the enquiry form with
// ?service=<key>. Every key used must be one the form recognises AND a real option in
// its select, otherwise the visitor lands on "Select…" and the enquiry arrives with no
// service attached. The three core services (fire risk assessment, fire engineering,
// health and safety) deep-link; this keeps them honest.

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const form = fs.readFileSync(path.join(root, "components/ContactForm.tsx"), "utf8");

describe("Service call-to-action presets", () => {
  test("every ?service= key on a service page is known to the form and is a real option", async () => {
    const { SERVICE_CATEGORIES } = await import("../lib/site");
    const labels = form.slice(form.indexOf("const SERVICE_LABELS"), form.indexOf("};", form.indexOf("const SERVICE_LABELS")));
    for (const c of SERVICE_CATEGORIES.filter((x) => x.ctaHref)) {
      const m = c.ctaHref.match(/^\/contact\?service=([a-z-]+)$/);
      assert.ok(m, `${c.slug} ctaHref is not a plain /contact?service= link: ${c.ctaHref}`);
      const key = m[1];
      assert.ok(labels.includes(`"${key}"`) || labels.includes(`${key}:`), `${key} is missing from SERVICE_LABELS`);
      assert.ok(form.includes(`<option value="${key}">`), `${key} is not an option in the form's select`);
    }
  });

  test("the three core services deep-link", async () => {
    const { SERVICE_CATEGORIES } = await import("../lib/site");
    const by = new Map(SERVICE_CATEGORIES.map((c) => [c.slug, c.ctaHref]));
    assert.equal(by.get("fire-safety"), "/contact?service=fire-risk-assessment");
    assert.equal(by.get("fire-engineering"), "/contact?service=fire-strategy");
    assert.equal(by.get("health-safety"), "/contact?service=health-safety");
  });

  test("the contact page fallback offers a phone number and an email address while the form loads", () => {
    const page = fs.readFileSync(path.join(root, "app/contact/page.tsx"), "utf8");
    const start = page.indexOf("<Suspense");
    const end = page.indexOf("</Suspense>", start);
    const block = page.slice(start, end);
    assert.match(block, /SITE\.emailHref/);
    assert.match(block, /SITE\.phoneHref/);
  });
});
