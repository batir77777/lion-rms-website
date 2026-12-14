import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// Copy rules for /services/legionella-risk-assessment (director's instruction,
// 14 December 2026). The page is assessment and advice only, states the
// director's own words about his qualification and nothing beyond them, and
// makes no insurance, accreditation, sampling or remedial-work claim.
const root = path.resolve(import.meta.dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const SRC = read("app/services/legionella-risk-assessment/page.tsx");
// Strip comments: the header comment legitimately names what the page must not say.
const COPY = SRC.replace(/\/\*[\s\S]*?\*\//g, " ");

describe("Legionella risk assessment page copy rules", () => {
  test("names ACoP L8 and HSG274 Part 2", () => {
    assert.match(COPY, /\bL8\b/);
    assert.match(COPY, /HSG274 Part 2/);
  });

  test("states the City & Guilds qualification in the director's words, with no level or date", () => {
    assert.match(COPY, /holds a City &(amp;)? Guilds Legionella qualification/);
    assert.ok(!/(level|Level)\s*\d|NVQ|certificate number|awarded in|since 20\d\d/.test(COPY));
  });

  test("makes no insurance, accreditation or scheme claim", () => {
    for (const re of [/insur/i, /UKAS/, /ISO ?17020/, /accredited/i, /certified/i, /approved by/i, /member of the (Legionella|Water)/i, /L8 compliant/i, /guarantee/i]) {
      assert.ok(!re.test(COPY), `forbidden claim ${re}`);
    }
  });

  test("never offers sampling, flushing, disinfection or remedial work", () => {
    // These words may appear only as things the page says it does NOT do.
    const lines = COPY.split("\n")
      .filter((l) => !/^\s*q:/.test(l)) // FAQ questions only ask; the answers below them carry the negation
      .filter((l) => /sampl|flush|disinfect|descal|remedial|monitoring programme/i.test(l));
    assert.ok(lines.length > 0);
    for (const l of lines) {
      assert.match(l, /\b(not|No\.|nor)\b|only needed|not usually|needed only|assess and advise|Where the assessment identifies work|Domestic hot/i, `ambiguous line: ${l.trim()}`);
    }
  });

  test("states no price or turnaround time", () => {
    assert.ok(!/£\s?\d/.test(COPY));
    assert.ok(!/(within|in) \d+ (hours|days|working days)/i.test(COPY));
  });

  test("is in the sitemap source and linked from Health & Safety", () => {
    assert.match(read("app/sitemap.ts"), /"\/services\/legionella-risk-assessment"/);
    assert.match(read("lib/site.ts"), /href: "\/services\/legionella-risk-assessment"/);
  });

  test("the enquiry preset exists in the contact form (label and option)", () => {
    const form = read("components/ContactForm.tsx");
    assert.match(form, /"legionella-risk-assessment": "Request a Legionella Risk Assessment"/);
    assert.match(form, /<option value="legionella-risk-assessment">/);
  });
});
