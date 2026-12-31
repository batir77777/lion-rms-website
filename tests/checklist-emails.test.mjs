import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { DOWNLOAD_NEXT_STEPS } from "../lib/download-next-steps.ts";
import { getAssessmentPrice } from "../lib/prices.ts";

const root = path.resolve(import.meta.dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const BOX = read("components/ChecklistEmails.tsx");
const PAGE = read("app/downloads/[slug]/page.tsx");

describe("Optional checklist emails", () => {
  test("the tick box starts empty and the form needs it", () => {
    assert.ok(!/defaultChecked|\bchecked=/.test(BOX));
    assert.match(BOX, /if \(!agree\.checked\)/);
    assert.match(BOX, /I can stop at any time/);
  });
  test("the download comes first and never depends on the box", () => {
    assert.ok(PAGE.indexOf("Download {item.title}") < PAGE.indexOf("<ChecklistEmails"));
    assert.match(PAGE, /No sign-up, no email address, and no tracking/);
    assert.match(BOX, /You can download everything here without it/);
  });
  test("the privacy policy describes it", () => {
    const p = read("app/privacy/page.tsx");
    for (const re of [/Checklist emails data/, /We only add you if you tick the box/, /"Checklist emails", "Until you ask us to stop/, /"Consent"/]) assert.match(p, re);
  });
  test("every download shows a real starting price", () => {
    for (const [slug, d] of Object.entries(DOWNLOAD_NEXT_STEPS)) assert.ok(getAssessmentPrice(d.priceId), slug);
  });
});
