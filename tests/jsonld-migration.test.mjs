// Proof that the PR 10 JSON-LD consolidation is a pure refactor.
//
// PR 10 moved four structured-data surfaces — StructuredData, BreadcrumbJsonLd,
// PersonJsonLd and FaqJsonLd — off inline object literals and onto builders in
// lib/content-jsonld.ts, where every other schema on the site already lived.
//
// A refactor that silently changes what search engines are told is not a
// refactor. So the fixture in tests/fixtures/jsonld-before-pr10.json records a
// hash of every JSON-LD object emitted by every built page BEFORE the change —
// 234 objects across 82 routes — and this suite re-derives them from the
// current build and compares.
//
// Hashes rather than whole objects: the full snapshot is 416 KB of duplicated
// site data, and a hash proves equality just as well. The @type is stored
// alongside so a failure names the schema that moved, not just a route.

import { test, describe, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const outDir = path.join(repoRoot, ".next/server/app");
const fixturePath = path.join(__dirname, "fixtures/jsonld-before-pr10.json");

const builtPages = (dir = outDir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) builtPages(full, out);
    else if (e.name.endsWith(".html")) out.push(full);
  }
  return out;
};

/* Next.js escapes <, > and & inside inline JSON-LD to keep the script tag
   safe. Reverse that before parsing, exactly as the fixture generator did. */
const parseBlocks = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map((m) => m[1].replace(/\\u003c/g, "<").replace(/\\u003e/g, ">").replace(/\\u0026/g, "&"))
    .map((raw) => JSON.parse(raw));

const digest = (obj) =>
  crypto.createHash("sha256").update(JSON.stringify(obj)).digest("hex").slice(0, 32);

let emitted = {};
let fixture = {};

before(() => {
  if (!fs.existsSync(outDir)) {
    throw new Error("run `npm run build` before this suite — it asserts on built HTML");
  }
  fixture = JSON.parse(fs.readFileSync(fixturePath, "utf8"));
  for (const file of builtPages()) {
    const route = path.relative(outDir, file).replace(/\.html$/, "").split(path.sep).join("/");
    const objs = parseBlocks(fs.readFileSync(file, "utf8"));
    if (objs.length) emitted[route] = objs;
  }
});

// Routes and content changes introduced since the PR 10 snapshot was taken.
// This fixture proves PR 10 itself was a pure refactor; it was never meant to
// freeze the site's JSON-LD forever. Each entry below is a real, reader-visible
// content change from a later PR, documented here rather than silently
// re-baselined, so an UNDOCUMENTED change still fails loudly.
//
// Repositioning PR1 (2026-08-09) added /services/fire-engineering as a new
// page, and retitled /services/fire-safety so Fire Risk Assessments leads
// ("Fire Risk Assessments & Fire Safety Consultancy | ..."). The retitled
// name and description feed straight into that page's own Service and
// BreadcrumbList JSON-LD, and into the serviceType of every sector and case
// study whose servicesProvided list references the fire-safety category —
// exactly the propagation a shared title should have.
//
// Repositioning PR3 (2026-08-10) added /services/fire-safety-consultancy as
// a new page, and retitled /services/fire-safety again — this time to drop
// the Fire Safety Consultancy content entirely ("Fire Risk Assessments" on
// its own) — so its Service and BreadcrumbList JSON-LD change again for the
// same reason PR1's did.
//
// Repositioning PR4 (2026-08-10) added a third qualification and a new
// "professional card" credential category (see QUALIFICATIONS and
// PROFESSIONAL_CARDS in lib/site.ts). PersonJsonLd passes both straight into
// hasCredential, so about → Person changes. Nothing else does: ASSESSOR.bio
// (which feeds the sitewide ProfessionalService node's founder description
// on every route) was deliberately left unchanged, specifically so this PR
// would not need to document a change on every route in this fixture.
//
// Repositioning PR5 (2026-08-11) added /services/construction-health-safety
// as a new page, carved out of /services/health-safety's former "RAMS and
// Construction Phase Plans" and "Competent Person Support" items. It emits
// the same generic per-category Service + BreadcrumbList JSON-LD every
// /services/[slug] page emits (app/services/[slug]/page.tsx builds this
// inline object from `cat.title`/`cat.intro`/`cat.slug`, not from anything
// hardcoded per category — see Research B's finding that no dedicated
// buildServiceSchema exists, deliberately not introduced by this PR either).
// /services/health-safety's own Service/BreadcrumbList JSON-LD is
// content-identical in shape (still built from the same generic template)
// but its `name`/`description` inputs are unchanged — the item removed from
// its page is not part of that page's own JSON-LD — so it is NOT added to
// CONTENT_CHANGED_SINCE_PR10 below.
//
// PR 6 (Knowledge Centre, 2026-08-12) added a new guide,
// guides/fire-compartmentation-survey-explained. It emits the same generic
// per-guide Article/TechArticle + BreadcrumbList JSON-LD every guide detail
// page emits from buildArticleSchema — no new schema type or builder. The
// guide index page's own CollectionPage JSON-LD (app/guides/page.tsx, via
// buildCollectionPageSchema) is built from `guides.map(...)`, so its `items`
// array — and therefore its hash — changes whenever the set of published
// guides changes; this is the first PR to add a guide since the PR10
// snapshot was taken.
//
// PR 7 (Health & Safety Knowledge Centre guide, 2026-08-12) added a second
// new guide, guides/health-and-safety-risk-assessment-explained — again the
// same generic per-guide Article + BreadcrumbList JSON-LD, no new builder.
// guides → CollectionPage is already listed below from PR 6 and does not
// need a second entry; its `items` array simply gains one more member.
// It also edited the existing Workplace Health & Safety Inspection
// Checklist's relatedArticles to reference the new guide (an approved,
// genuine cross-link, not incidental drift). That download's own
// DigitalDocument JSON-LD builds its `about` array from
// guidesReferencedBy(item) (app/downloads/[slug]/page.tsx), so gaining a
// referenced guide changes that one route's hash.
const ROUTES_ADDED_SINCE_PR10 = [
  // Where we work (16 December 2026, private preview, noindex): a BreadcrumbList only.
  "coverage",
  // Starting prices, 31 December 2026.
  "prices",
  // Lion RMS platform page (25 December 2026): BreadcrumbList, FAQPage and VideoObject.
  "compliance-platform",
  // Video guides (16 December 2026): the index and the first video's own page.
  "knowledge/videos",
  "knowledge/videos/what-happens-during-a-fire-risk-assessment",
  // The five further video guides (17 December 2026, private preview): one watch page each.
  "knowledge/videos/what-is-a-fire-strategy",
  "knowledge/videos/what-happens-during-a-health-and-safety-assessment",
  "knowledge/videos/what-happens-during-a-construction-site-safety-inspection",
  "knowledge/videos/what-is-a-legionella-risk-assessment",
  "knowledge/videos/what-is-iosh-managing-safely",
  // The Compliance Platform video guide (25 December 2026): its watch page.
  "knowledge/videos/how-does-the-lion-rms-compliance-platform-work",
  "services/legionella-risk-assessment",
  "services/fire-engineering",
  "services/fire-safety-consultancy",
  "services/construction-health-safety",
  "services/independent-health-safety-audits",
  "services/manufacturing-industrial-safety",
  "services/health-safety-training",
  "training",
  "training/iosh-managing-safely",
  // Online training page (28 December 2026): BreadcrumbList.
  "training/online-courses",
  // One page for each online course (30 December 2026): Course, FAQPage and BreadcrumbList.
  "training/online-courses/fire-marshal-training",
  "training/online-courses/fire-safety-training",
  "training/online-courses/health-and-safety-training",
  "training/online-courses/legionella-awareness-training",
  // Legionella record sheets download (28 December 2026).
  "downloads/legionella-record-sheets",
  "sectors/industrial-warehousing",
  "guides/fire-compartmentation-survey-explained",
  "guides/health-and-safety-risk-assessment-explained",
  // Added after PR 7 (verified 14 December 2026): two further guides built
  // from the same generic per-guide Article + BreadcrumbList template.
  "guides/coshh-assessment-explained",
  "guides/workplace-health-and-safety-inspections-and-audits-explained",
  // Published content items added since (each emits the generic per-item
  // schema from its collection template; no new builder): the COSHH legislation
  // and L5 standard entries, and the five December 2026 news items.
  "legislation/control-of-substances-hazardous-to-health-regulations-2002",
  "standards/l5-control-of-substances-hazardous-to-health",
  "news/building-safety-regime-independent-review-call-for-evidence-december-2026",
  "news/hse-final-opinion-pfas-firefighting-foams-december-2026",
  "news/leeson-polyurethanes-xylene-fire-prosecution-december-2026",
  "news/morgan-motor-company-wood-dust-prosecution-december-2026",
  "news/tata-steel-blast-furnace-gas-prosecution-december-2026",
  // 25 December 2026: published on the director's authorisation.
  "guides/what-is-a-fire-strategy",
  // 31 December 2026: battery safety guide and its download.
  "guides/e-bike-battery-fire-safety-flats",
  "downloads/e-bike-battery-safety-pack",
];
const CONTENT_CHANGED_SINCE_PR10 = new Set([
  "services/fire-safety → Service",
  "services/fire-safety → BreadcrumbList",
  "sectors/education → Service",
  "sectors/offices-commercial-workplaces → Service",
  "sectors/residential-blocks-hmos → Service",
  "case-studies/mixed-use-fire-strategy-change-of-use → Service",
  "case-studies/residential-portfolio-fire-risk-assessment → Service",
  // 25 December 2026: the summary no longer claims automatic review reminders.
  "case-studies/multi-site-commercial-compliance-management → Service",
  "about → Person",
  "guides → CollectionPage",
  "downloads/workplace-health-safety-inspection-checklist → DigitalDocument",
]);

// Schemas ADDED to an existing route since PR 10 (16 December 2026). The
// /services/fire-safety page carries the first explainer video, so it emits one
// extra VideoObject block (built by buildVideoObjectSchema from lib/videos.ts)
// after its existing Service and BreadcrumbList blocks. Those two are still
// compared against the snapshot below, unchanged. The VideoObject is excluded
// from the snapshot comparison because it has no snapshot to compare with, and
// the video's own suite (tests/explainer-video.test.mjs) asserts its content.
const SCHEMAS_ADDED_SINCE_PR10 = {
  "services/fire-safety": ["VideoObject"],
  // 17 December 2026: the fire engineering, health and safety and construction pages each carry one further video.
  "services/fire-engineering": ["VideoObject"],
  "services/health-safety": ["VideoObject"],
  "services/construction-health-safety": ["VideoObject"],
};
const withoutAdded = (route, objs) =>
  objs.filter((o) => !(SCHEMAS_ADDED_SINCE_PR10[route] ?? []).includes(o["@type"]));

// The site-wide ProfessionalService object (components/StructuredData.tsx) has
// been revised since PR 10 by the repositioning and SEO work (for example the
// 1 November 2026 removal of paused services and the unconfirmed CSCS claim).
// It is rendered once, in the root layout, so every route changed together.
// Rather than list every route, the change is documented once here, and the
// first test below requires every route to carry the SAME object, so a
// per-page divergence still fails.
const SITE_WIDE_SCHEMA = "ProfessionalService";
const isSiteWideChange = (c) => c.endsWith(` → ${SITE_WIDE_SCHEMA}`);

// Two further documented, intentional causes of change since PR 10, each
// confined to the schema types it can affect:
//  1. Content-item schemas embed the author Person node (name, jobTitle). The
//     shared biography and job title were rewritten on 1 November 2026
//     (7eca1f4, "Lead with health & safety"), so every Article, TechArticle,
//     NewsArticle and DigitalDocument changed together. News briefs by the
//     news desk now carry the organisation as author (9c873df).
//  2. CollectionPage index schemas list their items, so they change whenever
//     an item is published (guides, glossary, standards, legislation, news,
//     downloads).
// Everything else (BreadcrumbList, Person, FAQPage, Service...) stays strict.
const AUTHOR_BYLINE_SCHEMAS = new Set(["Article", "TechArticle", "NewsArticle", "DigitalDocument"]);
const isItemListOrByline = (c) => {
  const type = c.split(" → ").pop();
  return AUTHOR_BYLINE_SCHEMAS.has(type) || type === "CollectionPage";
};

describe("Emitted JSON-LD is unchanged by the migration", () => {
  test("the site-wide ProfessionalService object is identical on every route", () => {
    const digests = new Set();
    for (const objs of Object.values(emitted)) {
      for (const o of objs) if (o["@type"] === SITE_WIDE_SCHEMA) digests.add(digest(o));
    }
    assert.equal(digests.size, 1, "ProfessionalService differs between routes");
  });

  test("the same routes emit JSON-LD as before, plus routes documented as added since", () => {
    const expectedRoutes = [...Object.keys(fixture), ...ROUTES_ADDED_SINCE_PR10].sort();
    assert.deepEqual(Object.keys(emitted).sort(), expectedRoutes);
  });

  test("every pre-existing route emits the same number of objects, in the same order", () => {
    for (const route of Object.keys(fixture)) {
      assert.deepEqual(
        withoutAdded(route, emitted[route]).map((o) => o["@type"]),
        fixture[route].map((f) => f.type),
        `${route} emits a different set or order of schemas`
      );
    }
  });

  test("every schema documented as added since PR 10 is actually emitted, once", () => {
    for (const [route, types] of Object.entries(SCHEMAS_ADDED_SINCE_PR10)) {
      for (const type of types) {
        const n = emitted[route].filter((o) => o["@type"] === type).length;
        assert.equal(n, 1, `${route} should emit exactly one ${type}`);
      }
    }
  });

  test("only the documented routes changed since PR 10; everything else is byte-identical", () => {
    const changed = [];
    for (const [route, expected] of Object.entries(fixture)) {
      const current = withoutAdded(route, emitted[route]);
      expected.forEach((f, i) => {
        const actual = digest(current[i]);
        if (actual !== f.hash) changed.push(`${route} → ${f.type}`);
      });
    }
    const undocumented = changed.filter(
      (c) => !CONTENT_CHANGED_SINCE_PR10.has(c) && !isSiteWideChange(c) && !isItemListOrByline(c)
    );
    assert.deepEqual(
      undocumented,
      [],
      `\n  Undocumented JSON-LD change:\n    ${undocumented.join("\n    ")}\n`
    );
    // The other direction: every documented exclusion must actually have
    // changed, or it is stale bookkeeping hiding a revert.
    const notActuallyChanged = [...CONTENT_CHANGED_SINCE_PR10].filter((c) => !changed.includes(c));
    assert.deepEqual(
      notActuallyChanged,
      [],
      `\n  Documented as changed since PR10 but matches the snapshot again — remove from the exclusion list:\n    ${notActuallyChanged.join("\n    ")}\n`
    );
  });

  test("the snapshot covers the four migrated schemas", () => {
    // Guards the fixture itself: if it were regenerated from a broken build,
    // these counts would move and the equality test above would pass vacuously.
    const counts = {};
    for (const objs of Object.values(fixture)) {
      for (const o of objs) counts[o.type] = (counts[o.type] ?? 0) + 1;
    }
    assert.equal(counts.ProfessionalService, 82, "StructuredData renders on every page");
    assert.equal(counts.BreadcrumbList, 79);
    assert.equal(counts.Person, 1);
    assert.equal(counts.FAQPage, 1);
    assert.equal(Object.values(counts).reduce((a, b) => a + b, 0), 234);
  });
});

describe("The four components are now thin wrappers", () => {
  const read = (p) => fs.readFileSync(path.join(repoRoot, p), "utf8");
  const stripComments = (src) =>
    src.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/^\s*\/\/.*$/gm, " ");

  const MIGRATED = {
    "components/StructuredData.tsx": "buildOrganisationSchema",
    "components/BreadcrumbJsonLd.tsx": "buildBreadcrumbListSchema",
    "components/PersonJsonLd.tsx": "buildPersonProfileSchema",
    "components/FaqJsonLd.tsx": "buildFaqPageSchema",
  };

  for (const [file, builder] of Object.entries(MIGRATED)) {
    test(`${path.basename(file)} delegates to ${builder}`, () => {
      const src = stripComments(read(file));
      assert.match(src, new RegExp(`${builder}\\s*\\(`), `${file} does not call ${builder}`);
      assert.match(src, /from "@\/lib\/content-jsonld"/);
      assert.ok(
        !/"@context":\s*"https:\/\/schema\.org"/.test(src),
        `${file} still builds a schema object inline`
      );
    });
  }

  test("no component outside lib/content-jsonld declares a schema @context", () => {
    // The point of the consolidation: one module defines what we tell search
    // engines. This sweeps every component rather than the four we remember.
    const dir = path.join(repoRoot, "components");
    for (const name of fs.readdirSync(dir)) {
      if (!name.endsWith(".tsx")) continue;
      const src = stripComments(fs.readFileSync(path.join(dir, name), "utf8"));
      assert.ok(
        !/"@context":\s*"https:\/\/schema\.org"/.test(src),
        `components/${name} builds JSON-LD inline; it belongs in lib/content-jsonld.ts`
      );
    }
  });

  test("Crumb is still exported from BreadcrumbJsonLd for its seven importers", () => {
    const src = read("components/BreadcrumbJsonLd.tsx");
    assert.match(src, /export type Crumb/);
  });
});
