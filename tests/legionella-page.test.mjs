import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// Copy rules for /services/legionella-risk-assessment (director's instruction,
// 14 December 2026). The page is assessment and advice only, states the
// makes no claim about anyone's qualifications, certificates, refresher
// training or expiry dates (director's instruction of 14 December 2026), and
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

  test("makes no qualification, certificate, refresher or expiry claim", () => {
    for (const re of [/City &(amp;)? Guilds/i, /qualif/i, /certificat/i, /refresher/i, /expir/i, /valid for/i, /holds a\b/i, /\bLC[123]\b/, /\bNVQ\b/, /CMIOSH|Chartered Member/i]) {
      assert.ok(!re.test(COPY), `forbidden qualification wording ${re}`);
    }
  });

  test("makes no insurance, accreditation or scheme claim", () => {
    for (const re of [/insur/i, /UKAS/, /ISO ?17020/, /accredited/i, /certified/i, /approved by/i, /member of the (Legionella|Water)/i, /L8 compliant/i, /guarantee/i]) {
      assert.ok(!re.test(COPY), `forbidden claim ${re}`);
    }
  });

  test("never offers sampling, flushing, disinfection or remedial work", () => {
    // Work at sentence level over whitespace-normalised copy (JSX wraps lines).
    // These words may appear only in sentences that say we do NOT do them, or
    // that report what HSE says, or in FAQ questions that merely ask.
    const text = COPY.replace(/\s+/g, " ");
    const sentences = text.split(/(?<=[.?!]["'`]?)\s+/).filter((x) => /sampl|flush|disinfect|descal|remedial|monitoring programme/i.test(x));
    assert.ok(sentences.length >= 3);
    for (const x of sentences) {
      assert.match(
        x,
        /\bnot\b|\bNo\.|assess and advise|Do you|Where the assessment identifies work|^\W*q:/i,
        `sentence could read as an offer: ${x.slice(0, 120)}`
      );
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
