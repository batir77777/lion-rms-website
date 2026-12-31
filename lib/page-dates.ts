// ---------------------------------------------------------------------------
// Modification dates for authored pages (Phase 5A, PR 10).
//
// WHY THIS FILE EXISTS
//
// Until PR 10 the sitemap stamped 26 of its 78 URLs with `new Date()` — the
// moment the build ran. Every deployment therefore told Google that the
// homepage, every service page, every sector page and every case study had
// changed that day, whether or not a word had moved. A date that changes daily
// carries no information, and a date that is wrong every day is worse than no
// date at all.
//
// There is now no code path anywhere in app/sitemap.ts that can produce a
// build timestamp. Dates come from exactly two places:
//
//   1. CONTENT PAGES (52) — from the item's own front matter. Untouched by
//      this PR.
//   2. AGGREGATION PAGES (9) — derived from the newest item each one lists.
//      A listing page genuinely does change when its newest entry changes, so
//      this needs no registry and no maintenance.
//   3. AUTHORED PAGES (17) — this file. These have no content date anywhere
//      else, so one is recorded here.
//
// ---------------------------------------------------------------------------
// THE POLICY  (approved 8 August 2026)
// ---------------------------------------------------------------------------
//
// A substantive, user-facing content change:
//     update BOTH `contentHash` and `lastModified`.
//
// An accessibility-only, layout-only, metadata-only or refactor-only change:
//     update `contentHash` ONLY. Leave `lastModified` alone.
//
// Team wording (25 December 2026): the copy no longer says one person does all
// the work. `lastModified` moved on /, /about, /services and the training
// service page, where visible words changed. The biography also feeds sitewide
// structured data, so the other pages took a new hash only.
//
// The distinction cannot be automated, and pretending otherwise would be
// worse than stating it plainly: an aria-hidden attribute and a rewritten
// paragraph both change the rendered HTML, so the hash moves either way. What
// IS automated is that you cannot ignore the question — tests/sitemap-dates
// fails the build when a page's rendered output no longer matches its recorded
// hash, and names the page. At that point a human decides which of the two
// cases applies and edits accordingly.
//
// The homepage is the worked example. PR #28 moved four decorative step
// numerals from DOM text into CSS to clear a WCAG contrast failure. The
// rendered HTML changed, so the hash changed. Not one word a reader sees
// changed, so `lastModified` stayed at 2026-08-01.
//
// ---------------------------------------------------------------------------
// HASH BASELINE (re-recorded 14 December 2026)
// ---------------------------------------------------------------------------
//
// The hashes below are the output of `npm run sitemap:hashes` on a real-font
// Linux build (GitHub Actions ubuntu-latest, Node 22, `npm ci`, real Google
// Fonts), the same environment class Vercel builds in. They were reproduced
// by two independent runners, each building twice from a clean tree, so four
// builds in all, with identical output for all 27 routes.
//
// The earlier recorded hashes could not be reproduced on any platform that
// could be tried (sandbox Linux, GitHub Actions Linux, Windows), so they were
// replaced rather than patched. The test that compares them is unchanged.
// Hashes from a machine that cannot reach Google Fonts, or from Windows, will
// differ from these and are not authoritative; compare on Linux with real
// fonts or on the Vercel build.
//
// Header contrast (17 December 2026): the active Services menu trigger moved
// from teal-700 to teal-800 to clear a WCAG AA contrast failure on the grey
// header. That is a chrome change with no change to any words, so eleven
// service pages (the ones that show the trigger as active) took a new hash
// and every `lastModified` date was left as it was. The new hashes come from
// one real-font CI build of that change on top of main.
//
// Compliance Platform (25 December 2026): a new header item changed every
// authored page, so every hash was re-recorded from a real-font Linux build
// (Ubuntu, Node 22, `npm ci`). `lastModified` moved only where the wording of
// the page itself changed. The same build of the unchanged main branch matched
// 25 of 28 earlier hashes; the other three were already out of date.
//
// ---------------------------------------------------------------------------
// UPDATING A DATE
// ---------------------------------------------------------------------------
//
//   1. Make the change and run `npm run build`.
//   2. Run `npm test`. If the page's content changed, the sitemap-dates suite
//      fails and prints the route plus its new hash.
//   3. Paste the new hash in below.
//   4. If a reader would notice the change, set `lastModified` to today as
//      well. If they would not, leave it.
//
// `npm run sitemap:hashes` prints the current hash of every authored route,
// for when you would rather read them all than run the suite.
//
// ---------------------------------------------------------------------------
// WHERE THE INITIAL DATES CAME FROM
// ---------------------------------------------------------------------------
//
// Each was traced through git history and approved individually on 8 August
// 2026. The most recent commit touching a route was NOT used where it was
// metadata-only — every route's newest commit was a "Quality fixes: … twitter"
// or "Audit fixes: … OG" change, and taking those would have dated the whole
// site to the day the Open Graph sweep ran. The commit recorded against each
// entry is the most recent one that changed something a reader sees.
//
// ---------------------------------------------------------------------------
// PROVENANCE: TWO FORMS, AND ONLY TWO
// ---------------------------------------------------------------------------
//
// `source` normally cites the commit a date was traced to:
//
//     "574519f — Type 3 corrected to Type 4 and explanations rewritten"
//
// That form cannot express a date SET BY the change that records it. The SHA
// does not exist until the commit is written, and amending the entry
// afterwards changes the SHA again. For those, and only those, use:
//
//     "change-record: YYYY-MM-DD — what changed"
//
// /case-studies is the first. Its date is the day three summary-only cards
// were withdrawn from the index, by the change that wrote this line.
//
// tests/sitemap-dates accepts these two shapes and nothing else — not a bare
// date, not a free-form sentence with a date in it. Prefer the commit form
// wherever a commit can honestly be named.
//
// ---------------------------------------------------------------------------
// WHY ALL SEVENTEEN HASHES MOVED WHEN app/not-found.tsx WAS ADDED
// ---------------------------------------------------------------------------
//
// Adding a custom 404 changed the rendered bytes of EVERY page on the site,
// and the reason is not obvious: the root layout's `notFound` slot is
// serialised into each page's RSC flight payload. Before, that payload carried
// Next.js's built-in default 404 markup; now it carries ours. The React
// reference numbering in the payload shifts with it, which cascades through
// the rest of the document.
//
// So seventeen hashes were re-recorded and NOT ONE `lastModified` moved. The
// 404 is a new page; nothing on the other seventeen changed for a reader. That
// is the policy's second case, applied at scale.
//
// (/case-studies carries 2026-08-08 from the change before this one, where
// three summary-only cards were withdrawn. That date is not this change's.)
//
// Worth knowing before the next change of this kind: any edit to something the
// root layout renders — the header, the footer, the 404 slot — will move all
// seventeen. That is the mechanism working, not a fault, but it means the
// question "which of these did a reader actually notice?" has to be answered
// deliberately rather than by re-recording the lot and moving on.
//
// ---------------------------------------------------------------------------
// WHY NINE HASHES WERE RE-RECORDED WITHOUT ANY CONTENT CHANGING
// ---------------------------------------------------------------------------
//
// The nine dynamic routes — three /services, three /sectors, three
// /case-studies detail pages — carry hashes recorded AFTER a normaliser fix,
// not after an edit. Their original values were computed by a normaliser that
// could not strip the chunk hash out of a percent-encoded path, so they had a
// build artefact baked into them. See the note on the chunk regex in
// normalisePageHtml() for the mechanism.
//
// The consequence is worth stating plainly, because it is the reason the fix
// mattered: those nine values were only ever valid on a machine whose
// node_modules happened to produce the same chunk hash. Anywhere else — a
// fresh clone, CI, a colleague's laptop — the guard reported nine pages as
// content-changed when nothing had changed, which is precisely the kind of
// false alarm that teaches people to ignore a failing test.
//
// No `lastModified` was touched. Not one word a reader sees changed; only the
// measurement did.
// ---------------------------------------------------------------------------
// WHY FIFTEEN HASHES MOVED WHEN THE FOOTER GAINED A SERVICES COLUMN
// ---------------------------------------------------------------------------
//
// Repositioning PR1 (9 August 2026) added a Services column to the footer —
// see FOOTER_SERVICE_LINKS in lib/site.ts. The footer is rendered by the root
// layout, so — exactly as when app/not-found.tsx was added — every page's
// rendered bytes changed and every hash moved. Three routes ALSO changed
// `lastModified`, because their own content genuinely changed for a reader,
// not just their footer: `/services` (a new Fire Engineering card appeared),
// `/services/fire-safety` (retitled and restructured — see below), and the
// new `/services/fire-engineering`. The other fifteen entries below have new
// hashes and unchanged dates, for the same reason the seventeen did after the
// 404: nothing on those fifteen pages moved except the footer underneath them.
//
// `/services/fire-safety` is also the first page to carry PR1's two-section
// restructuring — see the ServiceSection type and its comment in lib/site.ts.
// Fire Risk Assessments now leads the page as a featured section; Fire Safety
// Consultancy follows as a second, separately anchored section. The two items
// that used to open the page — "Fire Engineering" and "Fire Strategies" — are
// gone from here because they moved to the new `/services/fire-engineering`,
// not because they were cut.
// ---------------------------------------------------------------------------
// WHY TWO HASHES MOVED FOR REPOSITIONING PR2 (HOMEPAGE), AND ONLY TWO
// ---------------------------------------------------------------------------
//
// PR2 rewrote the homepage's hero, trust strip, credentials-strip intro line
// and services section to present Fire Safety & Fire Engineering and Health
// & Safety & Construction Safety as co-equal disciplines. That is a
// substantive, reader-visible change, so `/` gets both a new hash and a new
// `lastModified`.
//
// `/services/health-safety` also gets a new hash, for a narrower reason: its
// "RAMS and Construction Phase Plans" item gained a stable `id` so the
// homepage's new Construction Health & Safety card can deep-link to it. The
// `id` attribute itself renders nothing a reader sees — no visible text,
// styling, or layout changed — so `lastModified` stays at 2026-07-29.
//
// Two other flat-item category pages, `/services/fire-engineering` and
// `/services/compliance-support`, share the same page component
// (app/services/[slug]/page.tsx) that gained this `id`-rendering logic, and a
// first version of the change moved their hashes too, for no reader-visible
// reason at all: React was serialising an explicit `"id":"$undefined"` into
// the RSC payload for every item without one. The fix spreads `id` in only
// when the item actually has one (see the comment at the call site), which
// keeps those two pages' hashes exactly where they were. Only the one page
// whose markup genuinely changed — health-safety, which now has a real `id`
// on one item — moved.
// ---------------------------------------------------------------------------
// WHY EVERY HASH MOVED AGAIN FOR REPOSITIONING PR3 (FIRE SAFETY CONSULTANCY
// ROUTE SEPARATION), AND WHICH THREE ALSO CHANGED DATE
// ---------------------------------------------------------------------------
//
// PR3 gives Fire Safety Consultancy its own page, `/services/fire-safety-
// consultancy`, carved out of the section it used to share with Fire Risk
// Assessments on `/services/fire-safety` (see ServiceSection, ServicePointer
// and the new SERVICE_CATEGORIES entry in lib/site.ts). Splitting it out
// changes FOOTER_SERVICE_LINKS's entry for Fire Safety Consultancy from an
// anchor into a real route. The footer renders on every page via the root
// layout, so — exactly as with the branded 404 and PR1's footer Services
// column — every authored and dynamic route's hash moves again, even though
// almost none of those pages' own visible content changed.
//
// Three routes ALSO changed `lastModified`, because a reader genuinely
// notices something different on them, not just their footer:
//
//   - `/services/fire-safety` — the Fire Safety Consultancy section (five
//     items) is gone from the page, replaced by a one-sentence pointer at the
//     anchor it used to occupy. The title, short description and intro were
//     also rewritten to lead with Fire Risk Assessments alone.
//   - `/services` — a fifth service card (Fire Safety Consultancy) appears,
//     same precedent as PR1 adding the Fire Engineering card.
//   - `/services/fire-safety-consultancy` — new page.
//
// The homepage's Fire Safety Consultancy card changes `href` (from the old
// anchor to the new page) with its title and description text unchanged —
// treated as hash-only, the same call made for the `id` attribute in PR2,
// since no visible text, styling or layout on `/` itself changed.
//
// Everything else below — every sector, case study, and the other two
// service pages — has a new hash and an UNCHANGED date: nothing on those
// pages moved except the footer underneath them.
// ---------------------------------------------------------------------------
// WHY ONLY THREE HASHES MOVED FOR REPOSITIONING PR4 (QUALIFICATIONS &
// PROFESSIONAL CREDIBILITY) — NOT EVERY PAGE, THIS TIME
// ---------------------------------------------------------------------------
//
// PR4 adds a third qualification (Level 6 Diploma in Applied Health and
// Safety) and a new "professional card" category (CSCS Professionally
// Qualified Person) — see QUALIFICATIONS and the new PROFESSIONAL_CARDS in
// lib/site.ts. Unlike PR1's footer column and PR3's footer-link change,
// neither of which could avoid touching every page, this change was
// deliberately kept out of anything the root layout renders on every route.
// ASSESSOR.bio — which feeds both PersonJsonLd's description on /about AND,
// via StructuredData.tsx, the sitewide ProfessionalService JSON-LD's
// founder.description on every page — was checked and deliberately NOT
// extended with the new credentials, precisely to avoid that cascade; see
// the comment on ASSESSOR.bio in lib/site.ts. The three pages that actually
// render CREDENTIALS/QUALIFICATIONS/PROFESSIONAL_CARDS directly are the only
// ones affected:
//
//   - `/` — the credentials strip and the AssessorSection badge row both gain
//     two new badges (the Level 6 Diploma and CSCS Professionally Qualified
//     Person). The hero eyebrow badge, hero sub-line and bottom CTA line are
//     deliberately left unchanged — kept concise, per the owner's explicit
//     instruction not to expand the hero into a long list of three diplomas.
//   - `/about` — a new paragraph on health & safety competence (naming the
//     Level 6 Diploma, CMIOSH, MIIRSM, AIEMA and CSCS Professionally
//     Qualified Person), the "Competence" value card rewritten to cover both
//     disciplines, and the credentials badge row gains the same two entries.
//     Person JSON-LD's hasCredential also gains a "Professional Card"
//     category — sourced from PROFESSIONAL_CARDS directly, not from bio.
//   - `/contact` — the "Qualifications" badge block gains the same two
//     entries.
//
// Every other authored route, and Footer.tsx itself, is untouched — verified
// by rebuilding after the ASSESSOR.bio decision above and confirming all
// sixteen other hashes matched their PR3-recorded values exactly.
//
// No award date, grade or expiry appears anywhere in this file, in
// lib/site.ts, or in any rendered page or structured data — per the owner's
// explicit instruction, only the qualification title and the card's printed
// category are recorded.
// ---------------------------------------------------------------------------

export interface PageDate {
  /** ISO date, YYYY-MM-DD. The last substantive user-facing content change. */
  lastModified: string;
  /** SHA-256 of the page's normalised built HTML. See normalisePageHtml(). */
  contentHash: string;
  /** The commit the date was traced to, and what it changed. Provenance, not code. */
  source: string;
}

export const AUTHORED_PAGE_DATES: Record<string, PageDate> = {
  "/": {
    lastModified: "2026-12-30",
    contentHash: "149c5faa5e3d0991",
    source: "f55ca24 — course prices also shown with VAT",
  },
  "/about": {
    lastModified: "2026-12-25",
    contentHash: "83e155b215ca7865",
    source: "7eca1f4 \u2014 H1, metadata and prose reordered to lead with health & safety, the hero no longer repeats the biography, and the \u201cevery assessment personally undertaken\u201d absolute is replaced",
  },
  "/services": {
    lastModified: "2026-12-25",
    contentHash: "c098af4807e969b9",
    source: "4367fa8 \u2014 What clients receive moved here from the homepage",
  },
  // Next.js 16 (27 December 2026): every hash moved because the framework writes
  // the page scaffolding differently. The visible text, links, metadata and
  // structured data of every sitemap page were compared with the live site and
  // are identical, so no lastModified moved.
  // Hero layout fix and Knowledge Centre video guide (16 December 2026): every
  // authored hash moved because the new routes and client components renumber
  // webpack chunk ids in each page's Flight payload (checked by building the
  // previous commit and comparing the rendered markup page by page: only the
  // fire-safety hero, the five photo-less service pages' accent panel and the
  // Knowledge hub panel differ, and those are layout-only, so no lastModified
  // moved). All hashes are from a real-font Linux CI run on both runners.
  // Video guides in the navigation (16 December 2026): every page's footer gained
  // a Video guides link, so every hash moved again; site chrome, hash only.
  // Footer navigation (17 December 2026): every page's footer gained a "Where we
  // work" link and the Knowledge Centre section links (Guides, Glossary, Standards,
  // Legislation, Downloads, Videos), so every hash moved once more; site chrome,
  // hash only, so no lastModified moved on account of it. All 28 hashes are from
  // one real-font Linux CI run (the probe printed each as CHANGED against the
  // previous baseline, and none as unchanged).
  // FRA explainer video (preview): /services/fire-safety gained a substantive
  // user-facing section, so its entry carries the new source. The other eight
  // [slug] service pages moved hash only: the new player and quiz client
  // components renumber webpack chunk ids in their Flight payload, and their
  // visible content is unchanged. All nine hashes are from a real-font Linux CI run.
  "/services/fire-safety": {
    lastModified: "2026-12-31",
    contentHash: "6455e47f8cf3984f",
    source: "change-record: 2026-12-31 \u2014 lists the new e-bike battery guide",
  },
  "/services/fire-safety-consultancy": {
    lastModified: "2026-12-25",
    contentHash: "994739727ed7f2cd",
    source: "0af6b97 \u2014 platform panel added",
  },
  "/services/fire-engineering": {
    lastModified: "2026-12-17",
    contentHash: "fd393210840dab04",
    source: "e7ed63d \u2014 an explainer video added: What is a fire strategy?",
  },
  "/services/health-safety": {
    lastModified: "2026-12-31",
    contentHash: "1f0e8d8e94df92f9",
    source: "0af6b97 \u2014 platform panel added",
  },
  "/services/construction-health-safety": {
    lastModified: "2026-12-25",
    contentHash: "1cf988a50eb81b8b",
    source: "9affd28 \u2014 AI summaries described as being introduced",
  },
  "/services/independent-health-safety-audits": {
    lastModified: "2026-12-25",
    contentHash: "613abee1c02ef554",
    source: "9affd28 \u2014 AI summaries described as being introduced",
  },
  "/services/manufacturing-industrial-safety": {
    lastModified: "2026-12-25",
    contentHash: "f6c72cff4e9f48b6",
    source: "9affd28 \u2014 AI summaries described as being introduced",
  },
  // PROVISIONAL HASH — computed in a Linux sandbox where Google Fonts is
  // blocked and next/font is stubbed, so every hash it produces differs from a
  // real build. The value below is well-formed but wrong, and is replaced from
  // the Windows hash report before this branch merges. The same applies to the
  // twenty-three entries around it: adding a footer link changed every page's
  // HTML, so all twenty-four hashes move together in this change.
  //
  // THE DATES DO NOT MOVE WITH THEM. Three routes changed in a way a reader
  // would notice, and only those three carry 2026-11-01:
  //
  //   /services/health-safety-training      new page
  //   /services/construction-health-safety  a section became a pointer
  //   /services                             a ninth card in the grid
  //
  // The same rule decided the Construction Health & Safety retitle later the
  // same day (20e1e44). Renaming that category changes the FOOTER LABEL on
  // every page, so all twenty-four hashes moved again — but the footer is a
  // shared component, so only the three routes whose OWN content changed took
  // the date: the construction page itself, /services (its card), and the
  // homepage (its card). Visible text changing inside a shared component is
  // still a shared-component change.
  //
  // The other twenty-one gained a footer link and, for the eight sibling
  // service pages, one more chip in the closing "Also available:" strip.
  // Neither is a content change, and the precedent is already in this file:
  // /services/fire-safety has sat at 2026-08-10 through PR5, the audits split
  // and the manufacturing split, gaining a chip each time without its date
  // moving. /services is the mirror case — aa35f69 records that its date was
  // wrongly left alone when the seventh card landed, because a new card IS
  // visible. A hash that moves for a shared-component change is not evidence
  // the page changed; backdating the sitemap to say otherwise is the exact
  // dishonesty this registry exists to prevent.
  "/services/health-safety-training": {
    lastModified: "2026-12-30",
    contentHash: "eda0caf0cbefc008",
    source: "920b5b9 — described for all kinds of workplaces, lists of limits replaced with one question on fit",
  },
  "/services/legionella-risk-assessment": {
    lastModified: "2026-12-31",
    contentHash: "e0fa4e09c9c77c26",
    source: "8991d08 — link to the online Legionella awareness course added",
  },
  "/services/compliance-support": {
    lastModified: "2026-12-25",
    contentHash: "3499f3c7e21214db",
    source: "9affd28 \u2014 platform panel added; review reminder wording corrected",
  },
  "/sectors": {
    lastModified: "2026-12-16",
    contentHash: "878117a38343b150",
    source: "4367fa8 \u2014 Who we help moved here from the homepage",
  },
  "/sectors/residential-blocks-hmos": {
    lastModified: "2026-12-31",
    contentHash: "4ffea7e4af9a722e",
    source: "change-record: 2026-12-31 \u2014 lists the new e-bike battery guide",
  },
  "/sectors/offices-commercial-workplaces": {
    lastModified: "2026-12-31",
    contentHash: "8458e3fe4d2ac999",
    source: "change-record: 2026-12-31 \u2014 lists the new e-bike battery guide",
  },
  "/sectors/education": {
    lastModified: "2026-12-31",
    contentHash: "b43b9de6d11ce8e4",
    source: "change-record: 2026-12-31 \u2014 lists the new e-bike battery guide",
  },
  "/sectors/industrial-warehousing": {
    lastModified: "2026-12-31",
    contentHash: "dccb519258b8b4bb",
    source: "change-record: 2026-12-31 \u2014 lists the new e-bike battery guide",
  },
  "/case-studies": {
    lastModified: "2026-11-01",
    contentHash: "fecf91b86d877597",
    source: "601ba29 \u2014 the mixed-use case-study summary no longer claims the fire strategy unlocked planning approval",
  },
  "/case-studies/residential-portfolio-fire-risk-assessment": {
    lastModified: "2026-11-01",
    contentHash: "38a4f6449e5f1d9f",
    source: "601ba29 \u2014 unverified testimonials removed from case-study detail pages",
  },
  "/case-studies/mixed-use-fire-strategy-change-of-use": {
    lastModified: "2026-11-01",
    contentHash: "48fe82f23d106530",
    source: "601ba29 \u2014 unverified testimonials removed, and the outcome no longer claims the fire strategy unlocked planning approval",
  },
  "/case-studies/multi-site-commercial-compliance-management": {
    lastModified: "2026-11-01",
    contentHash: "35ffbc4e6ef11c3b",
    source: "601ba29 \u2014 unverified testimonials removed from case-study detail pages",
  },
  "/prices": {
    lastModified: "2026-12-31",
    contentHash: "bcee980954f4f121",
    source: "change-record: 2026-12-31 — new page, starting prices set by the director (lib/prices.ts)",
  },
  "/faq": {
    lastModified: "2026-08-01",
    contentHash: "6c54fa0a8e6240c4",
    source: "574519f — FAQS Type 1-4 answer rewritten in lib/site.ts",
  },
  "/check": {
    lastModified: "2026-08-01",
    contentHash: "cc9524f9b34c79db",
    source: "8822620 — 'What this result is, and is not' disclaimer added",
  },
  "/training": {
    lastModified: "2026-12-30",
    contentHash: "8a1df1415ed4440f",
    source: "ac7272a — the four online courses shown as photo cards with prices",
  },
  "/training/online-courses": {
    lastModified: "2026-12-30",
    contentHash: "27b4809b40fa16d3",
    source: "920b5b9 — described for all kinds of workplaces, lists of limits replaced with one question on fit",
  },
  "/training/online-courses/fire-marshal-training": {
    lastModified: "2026-12-30",
    contentHash: "c8b98da7ddb2fa6c",
    source: "920b5b9 — described for all kinds of workplaces, lists of limits replaced with one question on fit",
  },
  "/training/online-courses/fire-safety-training": {
    lastModified: "2026-12-30",
    contentHash: "a4192331a501f2ef",
    source: "920b5b9 — described for all kinds of workplaces, lists of limits replaced with one question on fit",
  },
  "/training/online-courses/health-and-safety-training": {
    lastModified: "2026-12-30",
    contentHash: "0b8a20f8c76ed192",
    source: "920b5b9 — described for all kinds of workplaces, lists of limits replaced with one question on fit",
  },
  "/training/online-courses/legionella-awareness-training": {
    lastModified: "2026-12-30",
    contentHash: "4b39709243dab58a",
    source: "920b5b9 — described for all kinds of workplaces, lists of limits replaced with one question on fit",
  },
  "/training/iosh-managing-safely": {
    lastModified: "2026-12-17",
    contentHash: "5bc718d42a349428",
    source: "e7ed63d \u2014 an explainer video added: What is IOSH Managing Safely\u00ae?; the hash is the one the CI gate's own build path (a folder named head) produces, because this page loads an extra shared script chunk whose id depends on the build directory",
  },
  "/contact": {
    lastModified: "2026-12-25",
    contentHash: "b3e6e4f63ed4ea6d",
    source: "change-record: 2026-12-09 \u2014 contact introduction rewritten, same-day and broad fire-engineering claims removed, Request a Quote added, Legionella enquiry option added; 2026-12-14 \u2014 \u201cwhat happens next\u201d panel and service-specific enquiry presets added; 2026-12-25 \u2014 introduction mentions a platform demonstration",
  },
  "/compliance-platform": {
    lastModified: "2026-12-25",
    contentHash: "609d58919d75f337",
    source: "0af6b97 \u2014 new Compliance Platform page",
  },
  "/coverage": {
    lastModified: "2026-12-17",
    contentHash: "960a26aada8b488c",
    source: "change-record: 2026-12-17 \u2014 new Where we work page for London and the Home Counties: enforcing authorities checked against each authority\u2019s website, article 25 exceptions, housing-authority note, no local-office wording",
  },
};

/**
 * Reduce a built HTML page to the part of it that is actually content.
 *
 * WHAT IS REMOVED, and nothing else:
 *
 *  - The Next.js build ID. It is regenerated every build and appears twice:
 *    once as an HTML comment, once inside the RSC flight payload. It is
 *    extracted from the comment and every occurrence of that exact string is
 *    replaced, rather than pattern-matched — so this can only ever remove the
 *    build ID and never something that happens to look like one.
 *  - Content hashes in chunk and stylesheet filenames. These move whenever any
 *    shared JavaScript changes, which would otherwise mark every page on the
 *    site as modified because one component was refactored.
 *
 * WHAT SURVIVES: all visible text, headings, links, attributes, meta tags,
 * canonical URLs, Open Graph, and JSON-LD. Verified two ways in
 * tests/sitemap-dates.test.mjs — two consecutive builds produce identical
 * hashes, and inserting a single space into a heading changes them.
 */
export function normalisePageHtml(html: string): string {
  /*
   * The build ID appears in two places and NOT in the same form. Next.js
   * sanitises it inside the HTML comment — a build ID of "1j7r7hqr_qW9raK5t-XLd"
   * is written as "...t_XLd" there — while the RSC flight payload carries it
   * verbatim. Reading only the comment therefore misses the payload copy, and
   * every page hash moves on every build. Both are collected and each is
   * replaced wherever it occurs.
   */
  const candidates = new Set<string>();
  const comment = html.match(/<!--([A-Za-z0-9_-]{16,})-->/)?.[1];
  if (comment) candidates.add(comment);
  for (const m of html.matchAll(/\\"b\\":\\"([A-Za-z0-9_-]{16,})\\"/g)) candidates.add(m[1]);

  let out = html;
  for (const id of candidates) out = out.split(id).join("BUILD_ID");

  return out
    /*
     * Chunk paths appear in two shapes: as "/_next/static/chunks/..." in the
     * <script> tags, and as bare "static/chunks/..." inside the RSC flight
     * payload. The "/_next/" prefix is therefore optional. Names may also be
     * nested — "chunks/app/about/page-<hash>.js" as well as
     * "chunks/255-<hash>.js" — so the name part admits slashes.
     *
     * The name part also admits "%", because a DYNAMIC route's chunk path is
     * percent-encoded: the [slug] segment is emitted as
     *
     *     static/chunks/app/services/%5Bslug%5D/page-<hash>.js
     *
     * Without "%" in the class the match failed at "%5B", the hash was left in
     * place, and the recorded contentHash for every dynamic route moved
     * whenever that chunk's contents changed — nine routes in all: the three
     * /services, three /sectors and three /case-studies detail pages. This was
     * invisible on any machine whose node_modules still produced the chunk
     * hash present when the values were first recorded, and only surfaced on a
     * clean clone with a fresh `npm ci`, where the chunk hash differed. The
     * static routes were never affected, which is what made it look for a
     * while like a content change rather than a normalisation gap.
     */
    .replace(/(\/_next\/)?static\/chunks\/([A-Za-z0-9._%/-]*?)-[0-9a-f]{16,}\.js/g, "$1static/chunks/$2-HASH.js")
    .replace(/(\/_next\/)?static\/css\/[0-9a-f]{8,}\.css/g, "$1static/css/HASH.css");
}

/** Every route this registry covers, in declaration order. */
export const AUTHORED_ROUTES: readonly string[] = Object.keys(AUTHORED_PAGE_DATES);

/**
 * The recorded date for an authored route.
 *
 * Throws rather than falling back. A missing entry means a page reached the
 * sitemap without anyone deciding when it last changed, and the honest
 * response is to stop the build — the alternative is silently reintroducing
 * the build-timestamp problem this PR exists to remove.
 */
export function authoredPageDate(route: string): Date {
  const entry = AUTHORED_PAGE_DATES[route];
  if (!entry) {
    throw new Error(
      `No modification date recorded for the sitemap route "${route}".\n` +
        `Add an entry to lib/page-dates.ts with the date of its last substantive\n` +
        `content change and the hash of its built HTML. Do not use today's date\n` +
        `unless the page genuinely changed today.`
    );
  }
  return new Date(`${entry.lastModified}T00:00:00Z`);
}
