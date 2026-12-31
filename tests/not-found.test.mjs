// The branded 404.
//
// WHAT WAS THERE BEFORE. No app/not-found.tsx, so Next.js fell back to its
// built-in default component. Less broken than it sounds — the status was a
// correct 404 and the root layout still supplied the header, navigation,
// footer, skip link and <main> landmark. What it lacked was everything a lost
// reader needs: the heading was the bare numeral "404", the document title was
// "404: This page could not be found." (which also bypasses the site's
// "%s | Lion RMS" template), and there was no
// explanation and no route onward.
//
// Two things this suite pins that are easy to get wrong later. The 404 must
// stay OUT of the sitemap — it is not a destination — and out of the Pagefind
// index, which is built from the same .next/server/app directory the 404 is
// emitted into.

import { expectedSitemapCount, expectedIndexedPages } from "./helpers/expected-counts.mjs";
import { test, describe, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { KNOWLEDGE_PATH, SEARCH_PATH } from "@/lib/knowledge-sections";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const outDir = path.join(repoRoot, ".next/server/app");
const pagePath = path.join(repoRoot, "app/not-found.tsx");

/* React splits adjacent text nodes with empty comments. */
const html = () =>
  fs.readFileSync(path.join(outDir, "_not-found.html"), "utf8").replaceAll("<!-- -->", "");

before(() => {
  if (!fs.existsSync(outDir)) {
    throw new Error("run `npm run build` before this suite — it asserts on built HTML");
  }
});

const APPROVED_DESTINATIONS = ["/", "/services", "/sectors", KNOWLEDGE_PATH, SEARCH_PATH];

describe("The 404 exists and is ours", () => {
  test("app/not-found.tsx is present and is built", () => {
    assert.ok(fs.existsSync(pagePath), "app/not-found.tsx is missing");
    assert.ok(fs.existsSync(path.join(outDir, "_not-found.html")), "the 404 was not built");
  });

  test("Next.js's default 404 markup is gone", () => {
    const out = html();
    assert.equal(
      out.includes("This page could not be found."),
      false,
      "the built-in default 404 text is still being rendered"
    );
    assert.equal(out.includes("next-error-h1"), false, "the built-in default 404 markup survives");
  });

  test("the title follows the site template rather than bypassing it", () => {
    const title = html().match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
    assert.match(title, /Page not found/);
    assert.match(title, / \| Lion RMS$/);
  });

  test("it is marked noindex, and still followable", () => {
    const src = fs.readFileSync(pagePath, "utf8");
    assert.match(src, /robots:\s*\{\s*index:\s*false,\s*follow:\s*true\s*\}/);
    assert.match(html(), /<meta name="robots" content="[^"]*noindex/);
  });
});

describe("One descriptive heading, in words", () => {
  test("exactly one <h1>", () => {
    const count = (html().match(/<h1[\s>]/g) ?? []).length;
    assert.equal(count, 1, `expected one <h1>, found ${count}`);
  });

  test("the heading is a sentence, not a number", () => {
    // "404" is announced as a bare numeral by a screen reader and means
    // nothing to most readers. The numeral is kept as a small decorative
    // eyebrow above it, not as the heading.
    const h1 = html().match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g, "").trim() ?? "";
    assert.ok(h1.length > 12, `the <h1> is too terse to be useful: "${h1}"`);
    assert.equal(/^\d+$/.test(h1), false, "the <h1> is a bare number");
    assert.match(h1, /could not find that page/i);
  });

  test("heading order does not skip a level", () => {
    const levels = [...html().matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
    const inMain = levels.filter((n) => n <= 3);
    for (let i = 1; i < inMain.length; i += 1) {
      assert.ok(inMain[i] - inMain[i - 1] <= 1, `heading jumped from h${inMain[i - 1]} to h${inMain[i]}`);
    }
  });
});

describe("All five approved destinations are present and resolve", () => {
  for (const href of APPROVED_DESTINATIONS) {
    test(`links to ${href}`, () => {
      assert.match(
        html(),
        new RegExp(`href="${href.replace(/\//g, "\\/")}"`),
        `the 404 has no link to ${href}`
      );
    });
  }

  test("each destination is a real built route", () => {
    const routeFile = (r) => path.join(outDir, `${r === "/" ? "index" : r.replace(/^\//, "")}.html`);
    for (const href of APPROVED_DESTINATIONS) {
      assert.ok(fs.existsSync(routeFile(href)), `${href} is not a built page`);
    }
  });

  test("the search component itself is not embedded", () => {
    // Deliberate: rendering the search client here would download a search
    // engine and its index for someone who mistyped a URL. A link costs one
    // click.
    //
    // Comments are stripped first. The page's own comment explains why the
    // component is absent, and would otherwise satisfy a test for its absence
    // — a description of the decision passing as evidence of it.
    const src = fs
      .readFileSync(pagePath, "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/^\s*\/\/.*$/gm, "");
    assert.equal(/SiteSearch/.test(src), false, "the 404 embeds the search component");
    assert.equal(/pagefind/i.test(src), false, "the 404 pulls in Pagefind");
  });
});

describe("The 404 stays out of the sitemap and out of search", () => {
  test("no sitemap entry points at a 404 route", async () => {
    const mod = await import("../app/sitemap.ts");
    const fn = typeof mod.default === "function" ? mod.default : mod.default.default;
    const entries = await fn();
    const expectedUrls = expectedSitemapCount();
    assert.equal(entries.length, expectedUrls, `the sitemap should list ${expectedUrls} URLs, found ${entries.length}`);
    const offenders = entries
      .map((e) => new URL(e.url).pathname)
      .filter((p) => /not-found|404/.test(p));
    assert.deepEqual(offenders, []);
  });

  test("_not-found is not registered as an authored route", async () => {
    const { AUTHORED_ROUTES } = await import("../lib/page-dates");
    assert.equal(AUTHORED_ROUTES.length, 35);
    assert.equal(
      AUTHORED_ROUTES.some((r) => /not-found|404/.test(r)),
      false
    );
  });

  test("_not-found is excluded from the Pagefind index", () => {
    const fragmentDir = path.join(repoRoot, "public/pagefind/fragment");
    assert.ok(fs.existsSync(fragmentDir), "run `npm run build` — the Pagefind index is missing");
    const leaked = fs
      .readdirSync(fragmentDir)
      .filter((f) => /not-found/i.test(fs.readFileSync(path.join(fragmentDir, f)).toString("latin1")));
    assert.deepEqual(leaked, [], "the 404 reached the search index");
  });

  test("the 404 moved every authored hash and not one date", async () => {
    /*
     * Adding a custom 404 changes the rendered bytes of EVERY page: the root
     * layout's `notFound` slot is serialised into each page's RSC flight
     * payload, and the React reference numbering shifts with it. So all
     * seventeen hashes moved at the time — and no `lastModified` did, because
     * nothing a reader sees on those seventeen pages changed. The 404 is a
     * new page.
     *
     * Repositioning PR1 (2026-08-09) moved every hash again, for a different
     * reason: the footer gained a Services column, and the root layout
     * renders the footer on every page. It also added an eighteenth authored
     * route, /services/fire-engineering. See the change-record comments in
     * lib/page-dates.ts.
     *
     * Repositioning PR2 (2026-08-09) moved two more, on its own: `/` was
     * rewritten to present both disciplines as co-equal (date moved too),
     * and `/services/health-safety` gained a stable anchor id on one item
     * so the homepage's new Construction Health & Safety card could
     * deep-link to it (date did not move — nothing a reader sees changed).
     * See the "WHY TWO HASHES MOVED FOR REPOSITIONING PR2" comment in
     * lib/page-dates.ts.
     *
     * Repositioning PR3 (2026-08-10) moved every hash again — Fire Safety
     * Consultancy's footer link changed from an anchor to a real route, and
     * the footer renders on every page — and added a nineteenth authored
     * route, /services/fire-safety-consultancy. Three dates moved because a
     * reader genuinely notices something different: /services/fire-safety
     * (the Fire Safety Consultancy section replaced by a one-sentence
     * pointer), /services (a fifth service card), and the new page itself.
     * See the "WHY EVERY HASH MOVED AGAIN FOR REPOSITIONING PR3" comment in
     * lib/page-dates.ts.
     *
     * Repositioning PR4 (2026-08-10) moved only three hashes — a deliberate
     * departure from PR1 and PR3, which both had to touch the footer (and
     * therefore every page). PR4 keeps ASSESSOR.bio, and therefore the
     * sitewide ProfessionalService JSON-LD's founder description, unchanged;
     * only the three pages that render CREDENTIALS/QUALIFICATIONS/
     * PROFESSIONAL_CARDS directly moved: `/` (credentials strip and
     * AssessorSection gain two badges — the hero copy is deliberately left
     * unchanged), `/about` (new health & safety paragraph, rewritten
     * Competence card, two new badges, and Person JSON-LD's hasCredential
     * gains a Professional Card entry), and `/contact` (Qualifications badge
     * block gains two entries). See the "WHY ONLY THREE HASHES MOVED FOR
     * REPOSITIONING PR4" comment in lib/page-dates.ts.
     *
     * Repositioning PR5 (2026-08-11) moved every hash again — Construction
     * Health & Safety's footer link is new, and the footer renders on every
     * page — and added a twentieth authored route,
     * /services/construction-health-safety. Three dates moved because a
     * reader genuinely notices something different: /services/health-safety
     * (RAMS and Construction Phase Plans replaced by a one-sentence pointer),
     * /services (a sixth service card), and the new page itself. `/` stays
     * hash-only: only the Construction Health & Safety card's destination
     * changed, not its visible wording, so a reader sees nothing different.
     *
     * The table is written out in full so that a future change which moves
     * one of these has to say which, rather than re-recording the lot.
     */
    const { AUTHORED_PAGE_DATES, AUTHORED_ROUTES } = await import("../lib/page-dates");
    const EXPECTED = {
      "/": ["2026-12-30", "13ef0844858bb701"],
      "/about": ["2026-12-25", "048082676f33cf6a"],
      "/services": ["2026-12-25", "67e8f68499ef187c"],
      "/services/fire-safety": ["2026-12-31", "ddd88bff1b0fcb2c"],
      // Date moved 2026-12-17: new title, description, credentials, engagement steps, FAQs and links, now including Where we work.
      "/services/fire-safety-consultancy": ["2026-12-25", "6cd0babf341cc1ab"],
      // Dates and hashes moved 2026-12-17 on these five pages: an explainer video was added to each (six-video library).
      "/services/fire-engineering": ["2026-12-17", "f4a3dbeff43b5665"],
      "/services/health-safety": ["2026-12-31", "e50d95906348ff36"],
      "/services/construction-health-safety": ["2026-12-25", "39ce090e499c4895"],
      "/services/independent-health-safety-audits": ["2026-12-25", "fa6ccec924647095"],
      // Date moved 2026-11-01: the warehousing and construction cards gained
      // images in place of plain teal bands. Two new pictures on the page is
      // something a reader notices, which is the test for moving a date.
      "/services/manufacturing-industrial-safety": ["2026-12-25", "3a4fe5a13cda3655"],
      "/services/health-safety-training": ["2026-12-30", "cc9337d5d1054c25"],
      "/services/compliance-support": ["2026-12-25", "4dc01a896e9f0100"],
      "/sectors": ["2026-12-16", "49022826817c05f3"],
      "/sectors/residential-blocks-hmos": ["2026-12-31", "94b83241251d285b"],
      "/sectors/offices-commercial-workplaces": ["2026-12-31", "1a366221cf0ad94c"],
      "/sectors/education": ["2026-12-31", "99d696e21f6688c2"],
      "/sectors/industrial-warehousing": ["2026-12-31", "799c4d23c4dda9ae"],
      "/case-studies": ["2026-11-01", "ed6dc98d08e8e4cd"],
      "/case-studies/residential-portfolio-fire-risk-assessment": ["2026-11-01", "82f5476630d6f936"],
      "/case-studies/mixed-use-fire-strategy-change-of-use": ["2026-11-01", "a61e89e37ce9795e"],
      "/case-studies/multi-site-commercial-compliance-management": ["2026-11-01", "c219e95d3ed1e995"],
      "/prices": ["2026-12-31", "43ec5fdf1deead7f"],
      "/faq": ["2026-08-01", "8fbd609ef028094e"],
      "/check": ["2026-08-01", "b57ce4c169f5d326"],
      "/contact": ["2026-12-25", "0871404c246f9ea2"],
      // Where we work page, 2026-12-17.
      "/coverage": ["2026-12-17", "2bc6093ffe3a79de"],
      // IOSH Managing Safely® training section, 2026-12-12. The four date moves
      // above (/, health-safety, construction-health-safety, health-safety-
      // training) are reader-visible additions. Their hashes, and every other
      // recorded hash, are NOT re-recorded here: this sandbox cannot produce
      // the authoritative values, so all of them are to be re-recorded from the
      // owner's Windows build in one step. The two new routes carry hashes from
      // the sandbox build and are subject to the same re-record.
      // Compliance Platform page, 2026-12-25. Hashes re-recorded for the new header item.
      "/compliance-platform": ["2026-12-25", "e98e6fb02574fe60"],
      "/training": ["2026-12-30", "a897d89156afaaa3"],
      // Online training page, 2026-12-28; Buy now added 2026-12-29.
      "/training/online-courses": ["2026-12-30", "83d956c842ba39c6"],
      // One page for each online course, 2026-12-30.
      "/training/online-courses/fire-marshal-training": ["2026-12-30", "b513cdf97d3fff8f"],
      "/training/online-courses/fire-safety-training": ["2026-12-30", "0b98c4303652759f"],
      "/training/online-courses/health-and-safety-training": ["2026-12-30", "c6af192cd8d9e912"],
      "/training/online-courses/legionella-awareness-training": ["2026-12-30", "37a1a5a1f1e56e42"],
      "/training/iosh-managing-safely": ["2026-12-17", "0a082a09c4dd738e"],
      // Legionella Risk Assessment page, 2026-12-14 (draft). The new route and
      // the health-safety card that links to it carry hashes from the sandbox
      // build; like every other recorded hash they are to be re-recorded from
      // the owner's Windows build in one step.
      "/services/legionella-risk-assessment": ["2026-12-31", "bb432249e72261bf"],
    };
    assert.equal(Object.keys(EXPECTED).length, 35);
    assert.equal(AUTHORED_ROUTES.length, 35);

    const wrong = [];
    for (const [route, [date, hash]] of Object.entries(EXPECTED)) {
      const e = AUTHORED_PAGE_DATES[route];
      if (e.lastModified !== date) wrong.push(`${route}: date ${e.lastModified} != ${date}`);
      if (e.contentHash !== hash) wrong.push(`${route}: hash ${e.contentHash} != ${hash}`);
    }
    assert.deepEqual(wrong, []);
  });

  test("no date in the registry is today's build date by accident", async () => {
    // The failure mode PR 10 exists to prevent, re-asserted at the point a
    // bulk hash update makes it tempting to "just set them all to today".
    const { AUTHORED_PAGE_DATES } = await import("../lib/page-dates");
    const dates = new Set(Object.values(AUTHORED_PAGE_DATES).map((e) => e.lastModified));
    assert.ok(dates.size >= 4, "the registry has collapsed to too few distinct dates");
  });

  test("the index holds exactly one page per published content item and per video guide", () => {
    // The 404 is emitted into the same directory the index is built from, so
    // this is the number that would move if the allow-list ever stopped
    // filtering it. 52 through PR6; +1 for
    // guides/fire-compartmentation-survey-explained; +1 for PR 7's
    // guides/health-and-safety-risk-assessment-explained.
    const fragments = fs.readdirSync(path.join(repoRoot, "public/pagefind/fragment"));
    const expectedPages = expectedIndexedPages();
    assert.equal(fragments.length, expectedPages, `expected ${expectedPages} indexed pages, found ${fragments.length}`);
  });
});
