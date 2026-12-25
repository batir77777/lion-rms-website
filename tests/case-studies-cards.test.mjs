// Every case-study card must go somewhere.
//
// THE DEFECT. /case-studies rendered six cards. Three came from CASE_STUDIES
// and linked to a detail page. Three came from OTHER_CASES — RAMS &
// construction phase plans, a property management company, a consultancy firm
// — and were passed to the same CaseStudyCard with no `href`. They rendered as
// <article> rather than <a>, but kept the identical card styling INCLUDING
// `hover:-translate-y-1 hover:shadow-xl`. So they lifted under the cursor,
// could not be focused by keyboard, and led nowhere.
//
// A card that behaves like a link and is not one is worse than an absent card:
// a sighted mouse user is invited to click, and a keyboard user cannot reach
// it at all to discover that there was nothing there.
//
// The three entries stay in lib/case-studies.ts. Restoring one means writing
// its detail page and moving it into CASE_STUDIES — not rendering a
// destination-less card again, which is what these tests prevent.

import { test, describe, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { CASE_STUDIES, OTHER_CASES } from "@/lib/case-studies";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const outDir = path.join(repoRoot, ".next/server/app");
const indexHtml = () => fs.readFileSync(path.join(outDir, "case-studies.html"), "utf8");

before(() => {
  if (!fs.existsSync(outDir)) {
    throw new Error("run `npm run build` before this suite — it asserts on built HTML");
  }
});

/* The card root, whether <a> or <article>, carries this class string.
 *
 * Matched only inside a real class="…" attribute. The same markup appears a
 * second time inside the RSC flight payload as \"className\":\"…\", so a naive
 * substring count returns exactly double and every card looks unlinked — which
 * is how the first version of this file failed. */
const CARD_MARKER = "overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-sm";
const escapeRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const CARD_TAG = new RegExp(`<(\\w+)\\b([^>]*\\sclass="[^"]*${escapeRe(CARD_MARKER)}[^"]*"[^>]*)>`, "g");
const cardTags = (html) =>
  [...html.matchAll(CARD_TAG)].map((m) => ({ tag: m[1], attrs: m[2] }));

describe("Every rendered card has a destination", () => {
  test("the index renders exactly the three detailed case studies", () => {
    const html = indexHtml();
    for (const c of CASE_STUDIES) {
      assert.ok(
        html.includes(`/case-studies/${c.slug}`),
        `${c.slug} is missing from the index`
      );
    }
    const cards = cardTags(html);
    assert.equal(
      cards.length,
      CASE_STUDIES.length,
      `expected ${CASE_STUDIES.length} cards, found ${cards.length}`
    );
  });

  test("no summary-only entry is rendered", () => {
    // Matching on each entry's own title, so re-adding any one of the three is
    // caught individually rather than only as a count.
    const html = indexHtml();
    const offenders = OTHER_CASES.filter((c) => html.includes(c.title)).map((c) => c.title);
    assert.deepEqual(
      offenders,
      [],
      `\n  These have no detail page and must not be rendered as cards:\n    ${offenders.join("\n    ")}\n`
    );
  });

  test("the page component does not reference OTHER_CASES in its render", () => {
    const src = fs.readFileSync(path.join(repoRoot, "app/case-studies/page.tsx"), "utf8");
    const withoutComments = src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    assert.equal(
      /OTHER_CASES/.test(withoutComments),
      false,
      "OTHER_CASES is referenced in code again"
    );
  });

  test("the data itself is retained, not deleted", () => {
    // Hiding the cards must not lose the copy — restoring one should be a
    // matter of writing its detail page, not rewriting its summary.
    assert.equal(OTHER_CASES.length, 3);
    for (const c of OTHER_CASES) {
      assert.ok(c.title && c.body && c.sector, `${c.title}: incomplete summary`);
    }
  });
});

describe("No card offers an interactive affordance it cannot honour", () => {
  test("every card root on the built page is an anchor with an href", () => {
    const cards = cardTags(indexHtml());
    assert.ok(cards.length > 0, "no cards found on the page");
    const unlinked = cards.filter(
      (c) => c.tag !== "a" || !/href="\/case-studies\/[a-z0-9-]+"/.test(c.attrs)
    );
    assert.deepEqual(
      unlinked.map((c) => c.tag),
      [],
      `${unlinked.length} card(s) are not links to a case study`
    );
  });

  test("no hover-lift appears on a non-anchor element", () => {
    // The specific mismatch: a lift-and-shadow that says "click me" on
    // something a keyboard cannot even focus.
    const html = indexHtml();
    const lifts = [...html.matchAll(/<(\w+)[^>]*hover:-translate-y-1[^>]*>/g)].map((m) => m[1]);
    const nonAnchor = lifts.filter((tag) => tag !== "a");
    assert.deepEqual(
      nonAnchor,
      [],
      `hover-lift found on non-interactive element(s): ${nonAnchor.join(", ")}`
    );
  });

  test("CaseStudyCard still supports an href-less card, but nothing uses one", () => {
    // The component keeps the optional prop — removing it would be a wider
    // refactor than this fix — so the guard lives at the call site above.
    const src = fs.readFileSync(path.join(repoRoot, "components/CaseStudyCard.tsx"), "utf8");
    assert.match(src, /href\?: string/);
  });
});

describe("Structured data and dates", () => {
  test("the ItemList still lists exactly the three detailed case studies", () => {
    const html = indexHtml();
    const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .map((m) => JSON.parse(m[1].replace(/\\u003c/g, "<").replace(/\\u003e/g, ">").replace(/\\u0026/g, "&")));
    const list = blocks.find((o) => o["@type"] === "ItemList");
    assert.ok(list, "no ItemList on the case-studies index");
    assert.equal(list.itemListElement.length, CASE_STUDIES.length);
  });

  test("/case-studies records its last reader-visible change", async () => {
    // Removing three visible cards was the policy's FIRST case: both the hash
    // and the date move. That is still why this test exists.
    //
    // The pinned values moved on 1 November 2026, because the index page
    // changed again: the mixed-use study's `summary` renders on these cards,
    // and it no longer claims the fire strategy was "unlocking planning
    // approval". A reader of this page sees different words, so the date
    // moved with them.
    //
    // The assertion is deliberately not loosened to "any date". It still
    // names one, so the next change has to come back here and say what it
    // was — which is the whole point of the registry.
    const { AUTHORED_PAGE_DATES } = await import("../lib/page-dates");
    const entry = AUTHORED_PAGE_DATES["/case-studies"];
    assert.equal(entry.lastModified, "2026-11-01");
    // The hash is pinned in tests/not-found.test.mjs, which is where it last moved.
    assert.match(entry.source, /^[0-9a-f]{7} — the mixed-use case-study summary no longer claims the fire strategy unlocked planning approval$/);
  });

  test("no other authored-page DATE is touched", async () => {
    // This pinned the other sixteen hashes as well when the card removal
    // stood alone. The branded 404 legitimately moves all seventeen — its
    // markup lives in every page's RSC payload — so the hashes are now pinned
    // in tests/not-found.test.mjs, at the values that change produced.
    //
    // What stays here is the part the 404 must NOT disturb: the dates. Only
    // /case-studies moved, and only because three visible cards went away.
    //
    // /services and /services/fire-safety are deliberately absent from this
    // list as of repositioning PR1 (2026-08-09): that change retitled and
    // restructured both pages, which a reader would notice, so their dates
    // legitimately moved too. Pinning "no date drift at all" would defeat the
    // date policy's own first case (see lib/page-dates.ts) rather than guard
    // it. What PR1 must not do — untouched dates on every other authored
    // route — is asserted below.
    //
    // "/" is also deliberately absent as of repositioning PR2 (2026-08-09):
    // the homepage was rewritten to present Fire Safety & Fire Engineering
    // and Health & Safety & Construction Safety as co-equal disciplines,
    // which a reader would notice, so its date legitimately moved too. See
    // lib/page-dates.ts for the full account.
    //
    // "/about" and "/contact" are deliberately absent as of repositioning
    // PR4 (2026-08-10): both gained visible new qualification badges (the
    // Level 6 Diploma in Applied Health and Safety, CSCS Professionally
    // Qualified Person), and /about also gained a new paragraph and a
    // rewritten value card — changes a reader would notice, so both dates
    // legitimately moved too.
    //
    // "/services" and "/services/health-safety" are deliberately absent as of
    // repositioning PR5 (2026-08-11): /services gained a sixth card
    // (Construction Health & Safety), and /services/health-safety lost its
    // RAMS and Construction Phase Plans item in favour of a one-sentence
    // pointer to the new /services/construction-health-safety page — both
    // changes a reader would notice, so both dates legitimately moved too.
    // /services/construction-health-safety is a brand new authored route, so
    // it has no prior date to have "kept" in the first place, and is likewise
    // absent from this pin list.
    //
    // "/sectors" is deliberately absent as of the Manufacturing & Industrial
    // stage (2026-10-31): the Industrial & Warehousing card was retitled
    // Manufacturing, Industrial & Warehousing, its summary rewritten to lead
    // with health and safety, and the card now links to a page of its own —
    // changes a reader would notice, so its date legitimately moved too.
    // /sectors/industrial-warehousing and
    // /services/manufacturing-industrial-safety are brand new authored
    // routes with no prior date to have kept, and are likewise absent.
    //
    // "/sectors/residential-blocks-hmos" is deliberately absent as of the
    // Legionella Risk Assessment promotion (15 December 2026): the sector page
    // gained a visible "Legionella Risk Assessment" link among its relevant
    // services, a change a reader would notice, so its date legitimately
    // moved too. The other sector pages are unchanged and stay pinned.
    //
    // The three case-study DETAIL pages left this list on 1 November 2026.
    // TestimonialGrid was unmounted from CaseStudyDetail, so all three lost a
    // visible section — three quotes attributed to job titles only, with no
    // record of consent to publish — and the mixed-use study's outcome was
    // softened: it no longer claims the fire strategy "unlocked" planning
    // approval. Both are changes a reader would notice, so their dates
    // legitimately moved. What this test still guards is that THAT change did
    // not drag anything else with it.
    const { AUTHORED_PAGE_DATES } = await import("../lib/page-dates");
    // "/services/compliance-support" left this list on 25 December 2026: the
    // page gained a visible panel introducing the Lion RMS platform.
    const DATES = {
      "/sectors/offices-commercial-workplaces": "2026-07-29",
      "/sectors/education": "2026-07-29",
      "/faq": "2026-08-01",
      "/check": "2026-08-01",
    };
    const drifted = Object.entries(DATES)
      .filter(([route, date]) => AUTHORED_PAGE_DATES[route].lastModified !== date)
      .map(([route]) => route);
    assert.deepEqual(drifted, []);
    assert.equal(Object.keys(DATES).length, 4);
  });

  test("the three detail pages share one date, whatever it is", async () => {
    // Was pinned at 2026-08-01. The three pages changed together on
    // 1 November 2026 when TestimonialGrid was unmounted, so a fixed date no
    // longer says anything true. What is still worth asserting is that they
    // move TOGETHER: they render the same component, so one drifting alone
    // means someone edited a detail page by hand without the others.
    const { AUTHORED_PAGE_DATES } = await import("../lib/page-dates");
    const dates = CASE_STUDIES.map((c) => AUTHORED_PAGE_DATES[`/case-studies/${c.slug}`].lastModified);
    assert.equal(
      new Set(dates).size,
      1,
      `case-study detail dates have diverged: ${dates.join(", ")}`
    );
  });
});
