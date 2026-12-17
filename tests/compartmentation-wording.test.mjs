import { describe, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/*
 * The compartmentation guide explains a specialist survey. Lion RMS does not
 * currently offer standalone compartmentation (or fire door) surveys, and our
 * fire risk assessments include visual, non-intrusive observation only. These
 * tests keep the guide from drifting into implying otherwise. They read the
 * authored source, so they do not depend on a build.
 */

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = fs.readFileSync(
  path.join(repoRoot, "content/guides/fire-compartmentation-survey-explained.mdx"),
  "utf8"
);
const body = source.split(/^---$/m).slice(2).join("---");
const plain = (text) => text.replace(/\s+/g, " ");

describe("Compartmentation guide wording", () => {
  test("distinguishes visual, non-intrusive observation from a specialist survey", () => {
    assert.match(body, /^## What a fire risk assessment can and cannot tell you about compartmentation$/m);
    const text = plain(body);
    assert.ok(text.includes("visual, non-intrusive observation of compartmentation"));
    assert.ok(text.includes("does not open up ceilings, risers, voids or finishes"));
    assert.ok(text.includes("does not test or certify fire resistance"));
    assert.ok(text.includes("recommend that a specialist inspection or intrusive investigation is considered"));
  });

  test("says plainly that Lion RMS does not currently offer standalone surveys", () => {
    const text = plain(body);
    assert.ok(
      text.includes("Lion RMS does not currently offer standalone compartmentation surveys or fire door surveys")
    );
    assert.ok(text.includes("### Does Lion RMS carry out compartmentation surveys?"));
    assert.ok(text.includes("Lion RMS does not currently carry out standalone compartmentation surveys"));
  });

  test("contains no wording that offers or implies a standalone survey service", () => {
    const text = plain(body).toLowerCase();
    for (const phrase of [
      "arrange a survey",
      "book a survey",
      "our compartmentation survey",
      "we carry out compartmentation surveys",
      "we offer compartmentation surveys",
      "we can survey",
      "our surveyors",
      "request a survey",
    ]) {
      assert.ok(!text.includes(phrase), `the guide must not say "${phrase}"`);
    }
  });

  test("never describes our own work as verifying or surveying compartmentation", () => {
    const text = plain(body);
    // Sentences that speak in the first person plural about what we do.
    const firstPerson = text.split(/(?<=[.!?])\s+/).filter((s) => /\b(we|our|Lion RMS)\b/i.test(s));
    assert.ok(firstPerson.length >= 4, "expected the first-person statements to be present");
    for (const sentence of firstPerson) {
      assert.ok(
        !/\b(we|Lion RMS) (verify|certify|survey|inspect against|confirm compliance)\b/i.test(sentence),
        `first-person sentence implies a survey or verification service: ${sentence}`
      );
      if (/\b(verify|certify)\b/i.test(sentence)) {
        assert.ok(/\b(not|do not|does not)\b/i.test(sentence), `unqualified verify/certify: ${sentence}`);
      }
    }
  });

  test("the sitemap date moved with the content and the review attribution was not altered", () => {
    assert.match(source, /^updatedDate: "2026-12-17"$/m);
    assert.match(source, /^reviewedDate: "2026-08-12"$/m);
  });

  test("the meta description stays within 160 characters", () => {
    const desc = source.match(/^seoDescription: "(.*)"$/m)[1];
    assert.ok(desc.length <= 160, `seoDescription is ${desc.length} characters`);
  });
});
