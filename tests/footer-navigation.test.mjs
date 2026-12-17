// Guards for the footer navigation added on 17 December 2026: a "Where we
// work" link to /coverage, and the Knowledge Centre section links nested under
// the Knowledge Centre entry.
//
// Reads the BUILT output (.next/server/app), so it proves what visitors and
// crawlers receive. Run `npm run build` first, as for the other built-output
// suites.

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const outDir = path.join(repoRoot, ".next/server/app");

const pageFile = (route) =>
  path.join(outDir, route === "/" ? "index.html" : `${route.replace(/^\//, "")}.html`);
const footerOf = (route) => {
  const html = fs.readFileSync(pageFile(route), "utf8");
  const start = html.indexOf("<footer");
  const end = html.indexOf("</footer>", start);
  assert.ok(start >= 0 && end > start, `${route} has no footer`);
  return html.slice(start, end);
};
const hrefs = (footer) => [...footer.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]);
const textOf = (footer) => footer.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

// A spread of page types: the homepage, an authored page, the new coverage
// page, a [slug] service page and a Knowledge Centre index.
const SAMPLE_ROUTES = ["/", "/about", "/coverage", "/services/fire-safety-consultancy", "/knowledge", "/contact"];

describe("footer: Where we work", () => {
  for (const route of SAMPLE_ROUTES) {
    test(`${route} links to /coverage as "Where we work"`, () => {
      const footer = footerOf(route);
      assert.ok(hrefs(footer).includes("/coverage"), "no /coverage link in the footer");
      assert.match(textOf(footer), /Where we work/);
    });
  }

  test("the footer does not describe any office or branch, because the coverage page says there are none", () => {
    const text = textOf(footerOf("/"));
    assert.ok(!/\b(our|head|branch|regional) offices?\b/i.test(text), "footer wording implies an office");
    assert.ok(!/\bbranch(es)?\b/i.test(text), "footer wording implies a branch");
  });
});

describe("footer: Knowledge Centre links", () => {
  const EXPECTED = ["/guides", "/glossary", "/standards", "/legislation", "/downloads", "/knowledge/videos"];

  for (const route of SAMPLE_ROUTES) {
    test(`${route} footer carries the Knowledge Centre section links`, () => {
      const links = hrefs(footerOf(route));
      assert.ok(links.includes("/knowledge"), "the Knowledge Centre parent link is missing");
      for (const href of EXPECTED) assert.ok(links.includes(href), `footer lacks ${href}`);
    });
  }

  test("the section links sit in one list nested under the Knowledge Centre entry, in the editorial order", () => {
    const footer = footerOf("/");
    const nested = footer.match(/href="\/knowledge"[^>]*>Knowledge Centre<\/a>\s*<ul[^>]*>([\s\S]*?)<\/ul>/);
    assert.ok(nested, "no nested list directly after the Knowledge Centre link");
    const inList = [...nested[1].matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(inList, EXPECTED);
  });

  test("Overview and News are deliberately left out, to keep the column compact", () => {
    const footer = footerOf("/");
    const nested = footer.match(/href="\/knowledge"[^>]*>Knowledge Centre<\/a>\s*<ul[^>]*>([\s\S]*?)<\/ul>/)[1];
    assert.ok(!nested.includes('href="/news"'));
    assert.ok(!nested.includes('href="/knowledge"'));
  });

  test("the footer still has exactly four column headings, so no page skips a heading level", () => {
    const footer = footerOf("/");
    assert.equal((footer.match(/<h2[\s>]/g) ?? []).length, 4);
    assert.ok(!/<h3[\s>]/.test(footer));
  });

  test("every footer link that is a site route was built", () => {
    for (const href of hrefs(footerOf("/"))) {
      if (!href.startsWith("/") || href.includes("#") || href.startsWith("//")) continue;
      const file = pageFile(href);
      assert.ok(fs.existsSync(file) || fs.existsSync(file.replace(/\.html$/, "/index.html")), `${href} was not built`);
    }
  });
});
