// Automatically source-checked news briefs (director's decision, 8 December 2026).
//
// The mode must be narrow: news only, single items, allowed categories, no human
// sign-off fields, organisation author, and impossible to borrow from any other
// collection. These tests pin each of those edges, plus the exact disclosure text.
//
// Run with: npm test

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  checkStatusCoherence,
  checkPeopleReferences,
  checkAutomatedReviewMode,
} from "../lib/editorial-validation";
import {
  AUTOMATED_NEWS_DISCLOSURE,
  AUTOMATED_NEWS_CATEGORIES,
  AUTOMATED_REVIEW_MODE,
  NEWS_DESK_AUTHOR_ID,
} from "../lib/editorial-rules";
import { buildNewsArticleSchema } from "../lib/content-jsonld";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const NOW = "2026-07-01";

function brief(overrides = {}) {
  return {
    id: "n1",
    slug: "hse-publishes-a-thing",
    title: "HSE publishes a thing worth reporting briefly",
    summary: "A summary comfortably inside the editorial length guideline for listings and cards.",
    status: "published",
    authorId: NEWS_DESK_AUTHOR_ID,
    reviewMode: AUTOMATED_REVIEW_MODE,
    publishedDate: "2026-06-01",
    newsFormat: "single-item",
    newsCategory: "government-guidance",
    sourceUrl: "https://www.hse.gov.uk/example",
    sourceOrganisation: "HSE",
    sourceCheckedDate: "2026-06-01",
    tags: [],
    ...overrides,
  };
}
const a9 = (collections) => checkAutomatedReviewMode(collections).filter((i) => i.rule === "A9");

describe("the disclosure text", () => {
  test("is exactly the wording the director approved", () => {
    assert.equal(
      AUTOMATED_NEWS_DISCLOSURE,
      "This article has undergone automated source verification and has not been individually reviewed by a named professional."
    );
  });
  test("the news page renders it from the constant, in place of a reviewer", () => {
    const src = readFileSync(path.join(root, "app/news/[slug]/page.tsx"), "utf8");
    assert.match(src, /\{AUTOMATED_NEWS_DISCLOSURE\}/);
    assert.match(src, /const reviewer = !automated && item\.reviewerId/);
  });
});

describe("a valid automated brief", () => {
  test("passes A9, A2 and the people checks with no reviewer", () => {
    const c = { news: [brief()] };
    assert.equal(a9(c).length, 0);
    assert.equal(checkStatusCoherence(c, { now: NOW }).filter((i) => i.rule === "A2").length, 0);
    assert.equal(checkPeopleReferences(c).length, 0);
  });
});

describe("the mode cannot be widened", () => {
  test("a news item WITHOUT the mode still needs a reviewer (A2)", () => {
    const c = { news: [brief({ reviewMode: "named-professional", authorId: "batir-turakulov" })] };
    assert.equal(checkStatusCoherence(c, { now: NOW }).filter((i) => i.rule === "A2").length, 1);
  });
  test("the news desk cannot author a human-reviewed news item", () => {
    const c = { news: [brief({ reviewMode: "named-professional", reviewerId: "batir-turakulov" })] };
    assert.equal(a9(c).length, 1);
  });
  test("the news desk cannot author a guide, a standard, legislation or a download", () => {
    for (const collection of ["guides", "standards", "legislation", "downloads", "glossary"]) {
      const c = { [collection]: [brief({ reviewMode: undefined })] };
      assert.ok(a9(c).length >= 1, `${collection} must reject the news desk author`);
      assert.ok(checkPeopleReferences(c).some((i) => i.rule === "C4"), `${collection} must reject it in the registry check`);
    }
  });
  test("a guide cannot skip its reviewer by claiming the mode", () => {
    const c = { guides: [brief({ authorId: "batir-turakulov" })] };
    assert.equal(checkStatusCoherence(c, { now: NOW }).filter((i) => i.rule === "A2").length, 1);
  });
  test("every field recording a human sign-off is refused", () => {
    for (const field of ["reviewerId", "complianceReviewerId", "reviewedDate", "nextReviewDue", "verifiedBy"]) {
      const value = field.endsWith("Date") || field === "nextReviewDue" ? "2026-06-01" : "batir-turakulov";
      assert.ok(a9({ news: [brief({ [field]: value })] }).length >= 1, `${field} must be refused`);
    }
  });
  test("monthly round-ups need a named professional", () => {
    assert.equal(a9({ news: [brief({ newsFormat: "monthly-roundup" })] }).length, 1);
  });
  test("regulatory-change needs a named professional", () => {
    assert.ok(!AUTOMATED_NEWS_CATEGORIES.includes("regulatory-change"));
    assert.equal(a9({ news: [brief({ newsCategory: "regulatory-change" })] }).length, 1);
  });
  test("a high-risk item needs a named professional", () => {
    assert.equal(a9({ news: [brief({ riskTier: "high-risk" })] }).length, 1);
  });
  test("the news desk must be the author", () => {
    assert.equal(a9({ news: [brief({ authorId: "batir-turakulov" })] }).length, 1);
  });
  test("a source check date is required", () => {
    assert.equal(a9({ news: [brief({ sourceCheckedDate: undefined })] }).length, 1);
  });
});

describe("structured data", () => {
  test("an automated brief is authored by the organisation, never a person", () => {
    const ld = buildNewsArticleSchema({
      headline: "x", description: "y", path: "/news/x", authorId: NEWS_DESK_AUTHOR_ID,
    });
    assert.notEqual(ld.author["@type"], "Person");
    assert.equal(ld.author["@type"], ld.publisher["@type"]);
  });
  test("a human-reviewed brief is still authored by a person", () => {
    const ld = buildNewsArticleSchema({
      headline: "x", description: "y", path: "/news/x", authorId: "batir-turakulov",
    });
    assert.equal(ld.author["@type"], "Person");
  });
});
