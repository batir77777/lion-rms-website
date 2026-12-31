import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ASSESSMENT_PRICES, PRICES_PATH, priceWithVat } from "../lib/prices.ts";

const root = path.resolve(import.meta.dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

describe("Starting prices", () => {
  test("the figures are the ones the director set, with VAT worked out", () => {
    assert.deepEqual(ASSESSMENT_PRICES.map((p) => [p.id, p.from, priceWithVat(p.from)]), [
      ["fire", 245, "294"],
      ["health-safety", 235, "282"],
      ["legionella", 225, "270"],
    ]);
  });

  test("no page or component types an assessment price by hand", () => {
    for (const f of ["app/prices/page.tsx", "components/PriceNote.tsx", "app/services/[slug]/page.tsx", "app/services/legionella-risk-assessment/page.tsx"]) {
      assert.ok(!/£\s?\d/.test(read(f)), f);
    }
  });

  test("prices are shown as from-prices, before and with VAT, and depend on the premises", () => {
    for (const f of ["app/prices/page.tsx", "components/PriceNote.tsx"]) {
      const src = read(f);
      assert.match(src, /[Ff]rom /);
      assert.match(src, /plus VAT/);
      assert.match(src, /including VAT/);
      assert.match(src, /depends on your premises/);
    }
  });

  test("the page is in the sitemap, the footer and the three service pages", () => {
    assert.match(read("app/sitemap.ts"), /"\/prices"/);
    assert.match(read("components/Footer.tsx"), new RegExp(`href="${PRICES_PATH}"`));
    assert.match(read("app/services/[slug]/page.tsx"), /<PriceNote/);
    assert.match(read("app/services/legionella-risk-assessment/page.tsx"), /<PriceNote id="legionella"/);
  });

  test("each price links to a real enquiry choice", () => {
    const form = read("components/ContactForm.tsx");
    for (const p of ASSESSMENT_PRICES) assert.ok(form.includes(`value="${p.enquiryHref.split("service=")[1]}"`), p.id);
  });

  test("makes no promise of a time, a discount or a cheapest price", () => {
    const src = read("app/prices/page.tsx").replace(/\/\*[\s\S]*?\*\//g, "");
    for (const re of [/discount/i, /cheapest/i, /guarantee/i, /same day/i, /within \d+/i, /\bfree\b/i]) assert.ok(!re.test(src), String(re));
  });
});
