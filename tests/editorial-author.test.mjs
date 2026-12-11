// Neutral editorial author "Lion RMS Editorial" (director's instruction, 11 December 2026).
//
// AI-generated editorial drafts must not carry the director's name before he has
// reviewed them. These tests pin the edges of that change:
//   - the director's own author entry, credentials and reviewer entry are untouched;
//   - the neutral author is an organisation byline, never a Person, in structured data;
//   - it is accepted only on guides, news and downloads;
//   - nothing can be published under it without a recorded professional review;
//   - no existing content, published or draft, was re-attributed;
//   - the page templates never link it to /about, the director's own page.
//
// Run with: npm test

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  AUTHORS,
  REVIEWERS,
  AUTHOR_IDS,
  getAuthor,
  getEditorialByline,
  validatePeopleRegistry,
} from "../lib/people";
import {
  EDITORIAL_AUTHOR_ID,
  EDITORIAL_AUTHOR_NAME,
  EDITORIAL_AUTHOR_COLLECTIONS,
  NEWS_DESK_AUTHOR_ID,
} from "../lib/editorial-rules";
import {
  checkEditorialAuthor,
  checkPeopleReferences,
  checkAutomatedReviewMode,
  validateEditorialRules,
} from "../lib/editorial-validation";
import { buildPersonRef, buildArticleSchema, buildNewsArticleSchema } from "../lib/content-jsonld";
import { ASSESSOR, CREDENTIALS, SITE_URL } from "../lib/site";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(path.join(ROOT, rel), "utf8");

function item(overrides = {}) {
  return {
    id: "x1",
    slug: "a-draft-by-the-editorial-author",
    title: "A draft prepared by the neutral editorial author",
    summary: "A summary comfortably inside the editorial length guideline for listings and cards.",
    status: "draft",
    authorId: EDITORIAL_AUTHOR_ID,
    tags: [],
    ...overrides,
  };
}
const a10 = (collections) => checkEditorialAuthor(collections).filter((i) => i.rule === "A10");

describe("the identifier", () => {
  test("is the agreed name and a valid slug", () => {
    assert.equal(EDITORIAL_AUTHOR_NAME, "Lion RMS Editorial");
    assert.match(EDITORIAL_AUTHOR_ID, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.notEqual(EDITORIAL_AUTHOR_ID, NEWS_DESK_AUTHOR_ID);
  });
  test("may be used only on guides, news and downloads", () => {
    assert.deepEqual([...EDITORIAL_AUTHOR_COLLECTIONS].sort(), ["downloads", "guides", "news"]);
  });
});

describe("the director's own entries are untouched", () => {
  test("the author registry still holds exactly the director", () => {
    assert.deepEqual(AUTHORS.map((a) => a.id), ["batir-turakulov"]);
    assert.deepEqual(AUTHOR_IDS, ["batir-turakulov"]);
  });
  test("his profile, job title and credentials are still sourced from lib/site.ts", () => {
    const a = getAuthor("batir-turakulov");
    assert.equal(a.name, ASSESSOR.name);
    assert.equal(a.jobTitle, ASSESSOR.role);
    assert.deepEqual(a.credentials, CREDENTIALS);
    assert.ok(a.credentials.length > 0);
  });
  test("his reviewer entry is untouched, and the neutral author is not a reviewer", () => {
    assert.deepEqual(REVIEWERS.map((r) => r.id), ["batir-turakulov"]);
    assert.deepEqual(REVIEWERS[0].reviewScope, ["technical", "compliance", "editorial"]);
  });
  test("the neutral author has no person profile, photo or credentials", () => {
    assert.equal(getAuthor(EDITORIAL_AUTHOR_ID), undefined);
    assert.deepEqual(getEditorialByline(EDITORIAL_AUTHOR_ID), { name: "Lion RMS Editorial" });
    assert.equal(getEditorialByline("batir-turakulov"), undefined);
    assert.equal(getEditorialByline(NEWS_DESK_AUTHOR_ID), undefined);
  });
  test("the registry still validates", () => {
    assert.deepEqual(validatePeopleRegistry(), { valid: true, errors: [] });
  });
});

describe("structured data", () => {
  test("the neutral author is an Organization with no job title and no link to /about", () => {
    const ref = buildPersonRef(EDITORIAL_AUTHOR_ID);
    assert.equal(ref["@type"], "Organization");
    assert.equal(ref.name, "Lion RMS Editorial");
    assert.equal("jobTitle" in ref, false);
    assert.equal(ref.url, SITE_URL);
    assert.ok(!JSON.stringify(ref).includes("/about"));
  });
  test("the director's own Person reference is exactly as before", () => {
    assert.deepEqual(buildPersonRef("batir-turakulov"), {
      "@type": "Person",
      name: ASSESSOR.name,
      jobTitle: ASSESSOR.role,
      url: `${SITE_URL}/about`,
    });
  });
  test("an unknown id still yields no author rather than a half-built one", () => {
    assert.equal(buildPersonRef("nobody"), undefined);
  });
  test("guides, and news that is not automated, emit the organisation author", () => {
    const g = buildArticleSchema({
      schemaType: "Article", headline: "x", description: "y", path: "/guides/x", authorId: EDITORIAL_AUTHOR_ID,
    });
    assert.equal(g.author["@type"], "Organization");
    const n = buildNewsArticleSchema({
      headline: "x", description: "y", path: "/news/x", authorId: EDITORIAL_AUTHOR_ID,
    });
    assert.equal(n.author["@type"], "Organization");
    assert.equal(n.author.name, "Lion RMS Editorial");
  });
  test("the director's guides and the automated desk are unchanged", () => {
    const g = buildArticleSchema({
      schemaType: "Article", headline: "x", description: "y", path: "/guides/x", authorId: "batir-turakulov",
    });
    assert.equal(g.author["@type"], "Person");
    const desk = buildNewsArticleSchema({
      headline: "x", description: "y", path: "/news/x", authorId: NEWS_DESK_AUTHOR_ID,
    });
    assert.equal(desk.author["@type"], desk.publisher["@type"]);
    assert.equal(desk.author.name, desk.publisher.name);
  });
});

describe("rule A10: the neutral author cannot publish unreviewed work", () => {
  test("a draft or in-review item in an allowed collection passes", () => {
    for (const collection of ["guides", "news", "downloads"]) {
      for (const status of ["draft", "in-review"]) {
        assert.equal(a10({ [collection]: [item({ status })] }).length, 0, `${collection}/${status}`);
      }
    }
  });
  test("a published item with no reviewer is an error", () => {
    const issues = a10({ guides: [item({ status: "published", publishedDate: "2026-12-01" })] });
    assert.equal(issues.length, 1);
    assert.equal(issues[0].severity, "error");
  });
  test("a reviewer without a review date is still an error, and the reverse", () => {
    assert.equal(a10({ guides: [item({ status: "published", reviewerId: "batir-turakulov" })] }).length, 1);
    assert.equal(a10({ guides: [item({ status: "published", reviewedDate: "2026-12-01" })] }).length, 1);
  });
  test("a published item with a recorded review passes: the director may approve it under this byline", () => {
    const ok = item({ status: "published", reviewerId: "batir-turakulov", reviewedDate: "2026-12-01" });
    for (const collection of ["guides", "news", "downloads"]) {
      assert.equal(a10({ [collection]: [ok] }).length, 0, collection);
    }
  });
  test("legislation, standards and glossary may not use it at all", () => {
    for (const collection of ["legislation", "standards", "glossary"]) {
      const issues = a10({ [collection]: [item()] });
      assert.equal(issues.length, 1, collection);
      assert.match(issues[0].message, /only for/);
    }
  });
  test("it is wired into the full rule set", () => {
    const issues = validateEditorialRules({ guides: [item({ status: "published", publishedDate: "2026-12-01" })] }, { now: "2026-12-11" });
    assert.ok(issues.some((i) => i.rule === "A10" && i.severity === "error"));
  });
});

describe("people references", () => {
  test("the neutral author is not reported as missing from the author registry", () => {
    const c = { guides: [item()] };
    assert.equal(checkPeopleReferences(c).filter((i) => i.rule === "C4").length, 0);
  });
  test("any other unknown author is still reported", () => {
    const c = { guides: [item({ authorId: "nobody" })] };
    assert.equal(checkPeopleReferences(c).filter((i) => i.rule === "C4").length, 1);
  });
  test("the neutral author cannot unlock the automated news mode", () => {
    const c = {
      news: [item({
        reviewMode: "automated-source-verification", newsFormat: "single-item",
        newsCategory: "government-guidance", sourceCheckedDate: "2026-12-01",
      })],
    };
    const a9 = checkAutomatedReviewMode(c).filter((i) => i.rule === "A9");
    assert.ok(a9.length >= 1, "automated mode must still require the news desk author");
  });
  test("the news desk still cannot be used on a guide", () => {
    const c = { guides: [item({ authorId: NEWS_DESK_AUTHOR_ID })] };
    assert.ok(checkAutomatedReviewMode(c).some((i) => i.rule === "A9"));
  });
});

describe("the schemas", () => {
  const schemas = read("lib/content-schemas.ts");
  const define = (name) => {
    const start = schemas.indexOf(`export const ${name} =`);
    assert.ok(start >= 0, name);
    const next = schemas.indexOf("\nexport const ", start + 10);
    return schemas.slice(start, next === -1 ? undefined : next);
  };
  test("guides, news and downloads accept the neutral author", () => {
    for (const name of ["articleSchema", "newsArticleSchema", "downloadResourceSchema"]) {
      assert.match(define(name), /EDITORIAL_AUTHOR_ID/, name);
    }
  });
  test("legislation, standards and glossary do not", () => {
    for (const name of ["legislationPageSchema", "standardGuidancePageSchema", "glossaryTermSchema"]) {
      assert.doesNotMatch(define(name), /EDITORIAL_AUTHOR_ID/, name);
    }
    assert.doesNotMatch(schemas.slice(schemas.indexOf("export const baseFields"), schemas.indexOf("export const articleSchema")), /EDITORIAL_AUTHOR_ID/);
  });
});

describe("existing content is not re-attributed", () => {
  const velite = path.join(ROOT, ".velite");
  const built = existsSync(velite);
  test("no item in any collection uses the neutral author yet", { skip: !built && "content not built" }, () => {
    for (const f of readdirSync(velite).filter((n) => n.endsWith(".json"))) {
      const items = JSON.parse(readFileSync(path.join(velite, f), "utf8"));
      for (const it of items) {
        assert.notEqual(it.authorId, EDITORIAL_AUTHOR_ID, `${f}: ${it.slug}`);
      }
    }
  });
  test("every authored item still names the director or the news desk", { skip: !built && "content not built" }, () => {
    const allowed = new Set(["batir-turakulov", NEWS_DESK_AUTHOR_ID]);
    for (const f of readdirSync(velite).filter((n) => n.endsWith(".json"))) {
      for (const it of JSON.parse(readFileSync(path.join(velite, f), "utf8"))) {
        assert.ok(allowed.has(it.authorId), `${f}: ${it.slug} has ${it.authorId}`);
      }
    }
  });
  test("no MDX file in the repository names the neutral author", () => {
    for (const dir of ["guides", "news", "downloads", "legislation", "standards", "glossary"]) {
      const d = path.join(ROOT, "content", dir);
      if (!existsSync(d)) continue;
      for (const f of readdirSync(d).filter((n) => n.endsWith(".mdx"))) {
        assert.doesNotMatch(readFileSync(path.join(d, f), "utf8"), /authorId:\s*["']?lion-rms-editorial/, `${dir}/${f}`);
      }
    }
  });
});

describe("the page templates", () => {
  const templates = ["app/guides/[slug]/page.tsx", "app/news/[slug]/page.tsx", "app/downloads/[slug]/page.tsx"];
  test("guides, news and downloads show the neutral byline", () => {
    for (const rel of templates) {
      const src = read(rel);
      assert.match(src, /getEditorialByline/, rel);
      assert.match(src, /editorialByline\.name/, rel);
    }
  });
  test("the neutral byline is plain text and never links to /about, the director's page", () => {
    for (const rel of templates) {
      const src = read(rel);
      const start = src.indexOf("{!author && editorialByline && (");
      assert.ok(start >= 0, rel);
      const end = src.indexOf("\n            )}", start);
      assert.doesNotMatch(src.slice(start, end), /href=|Link/, rel);
    }
  });
  test("pages that may not use the neutral author do not know about it", () => {
    for (const rel of ["app/legislation/[slug]/page.tsx", "app/standards/[slug]/page.tsx", "app/glossary/[slug]/page.tsx"]) {
      assert.doesNotMatch(read(rel), /getEditorialByline/, rel);
    }
  });
});
