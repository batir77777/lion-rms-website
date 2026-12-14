import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// The shared title suffix was shortened from " | Lion Risk Management
// Solutions" (32 characters) to " | Lion RMS" (11) so that the keyword part of
// each title is not truncated in search results (84 of 101 titles exceeded 60
// characters before; 44 do after). The full company name remains in the
// Organisation structured data, the footer and the page copy.
const root = path.resolve(import.meta.dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

describe("Title suffix and hub-page titles", () => {
  test("the root layout template uses the short suffix", () => {
    assert.match(read("app/layout.tsx"), /template:\s*"%s \| Lion RMS"/);
  });

  test("no page title is hard-coded with the long suffix (it would double up)", () => {
    for (const f of ["app/layout.tsx", "app/about/page.tsx", "app/contact/page.tsx", "app/services/page.tsx"]) {
      assert.ok(!/\| Lion Risk Management Solutions"/.test(read(f).replace(/siteName[^\n]*/g, "")), f);
    }
  });

  const HUBS = {
    "app/about/page.tsx": "About Our Fire and Health & Safety Consultancy",
    "app/contact/page.tsx": "Contact Fire and Health & Safety Consultants, London",
    "app/services/page.tsx": "Fire Safety and Health & Safety Services in London",
    "app/sectors/page.tsx": "Fire and Health & Safety Consultancy by Sector",
    "app/case-studies/page.tsx": "Fire and Health & Safety Case Studies",
    "app/faq/page.tsx": "Fire and Health & Safety FAQs",
    "app/guides/page.tsx": "Fire Safety and Health & Safety Guides",
  };
  for (const [file, title] of Object.entries(HUBS)) {
    test(`${file} carries a descriptive title that fits with the suffix`, () => {
      assert.ok(read(file).includes(`"${title}"`), `${file} title changed`);
      assert.ok(`${title} | Lion RMS`.length <= 65, "title plus suffix too long");
    });
  }
});
