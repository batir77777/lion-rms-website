import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, cpSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import * as L from "./lib.mjs";
import { checkUrl } from "./cli.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const policy = JSON.parse(readFileSync(join(here, "..", "editorial-policy.json"), "utf8"));
// Fixed inactive fixture: the shipped file may be active, and these tests need the inactive case.
const authFile = { categories: { "news-brief": { active: false, activatedOn: null, expiresOn: null, requiredSupervisedItems: 4, supervisedItems: [], maxDays: 90 } } };
const shippedAuth = JSON.parse(readFileSync(join(here, "..", "standing-authorisation.json"), "utf8"));
const TODAY = "2026-12-10";

const news = (over = {}) => {
  const d = {
    id: "news-test-item", slug: "test-item", contentType: "news", title: "Government publishes revised guidance on widget safety",
    status: "in-review", authorId: "batir-turakulov", publishedDate: "2026-12-09", sourceUrl: "https://www.gov.uk/guidance/widget-safety",
    sourceOrganisation: "GOV.UK", sourceCheckedDate: "2026-12-09", ...over,
  };
  const fm = Object.entries(d).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}: "${v}"`).join("\n");
  return `---\n${fm}\n---\n\nBody text.\n`;
};
const table = (url = "https://www.gov.uk/guidance/widget-safety") =>
  `Summary\n\n## Source verification\n\n| Claim | Source | Date checked |\n|---|---|---|\n| Guidance revised | ${url} | 2026-12-09 |\n`;
const existing = (o = {}) => ({ slugs: new Set(["other"]), ids: new Set(["news-other"]), titles: ["BS 8214:2026 published, replacing the 2016 fire door code of practice"], sourceUrls: new Set(), ...o });
const run = (over = {}) => {
  const path = over.path ?? "content/news/test-item.mdx";
  return L.policyCheck({
    changes: over.changes ?? [{ status: "A", path }], policy, auth: over.auth ?? authFile, today: TODAY,
    paused: over.paused, fromFork: over.fromFork, prBody: over.prBody ?? table(),
    addedFile: over.file === null ? null : { path, mode: over.mode ?? "100644", text: over.file ?? news() }, existing: over.existing ?? existing(),
    siteSupportsAutomatedNews: over.site ?? true,
  });
};

test("one added news file is classified as a news brief; anything else is a human change", () => {
  assert.equal(L.classify([{ status: "A", path: "content/news/a-b.mdx" }], policy).kind, "news-brief");
  assert.equal(L.classify([{ status: "A", path: "content/guides/a-b.mdx" }], policy).kind, "article");
  assert.equal(L.classify([{ status: "M", path: "content/news/a-b.mdx" }], policy).kind, "other");
  assert.equal(L.classify([{ status: "A", path: "content/news/a-b.mdx" }, { status: "M", path: "package.json" }], policy).kind, "other");
  assert.equal(L.classify([{ status: "A", path: ".github/workflows/x.yml" }], policy).kind, "other");
  assert.equal(L.classify([{ status: "A", path: "content/news/../../lib/x.mdx" }], policy).kind, "other");
  assert.equal(L.classify([{ status: "D", path: "content/news/a-b.mdx" }], policy).kind, "other");
});

test("a clean news brief passes the policy but still needs approval while no authorisation is active", () => {
  const r = run();
  assert.deepEqual(r.violations, []);
  assert.equal(r.kind, "news-brief");
  assert.equal(r.tier, 1);
  assert.equal(r.needsApproval, true);
});

test("automation may not name a reviewer or record a review", () => {
  for (const f of ["reviewerId", "complianceReviewerId", "verifiedBy", "reviewedDate", "nextReviewDue"]) {
    const r = run({ file: news({ [f]: "batir-turakulov" }) });
    assert.ok(r.violations.some((v) => v.includes(`"${f}"`)), f);
  }
});

test("dates, duplicates, sources and the verification table are enforced", () => {
  assert.ok(run({ file: news({ publishedDate: "2026-12-20" }) }).violations.some((v) => /future/.test(v)));
  assert.ok(run({ file: news({ sourceCheckedDate: "2026-12-30" }) }).violations.some((v) => /future/.test(v)));
  assert.ok(run({ file: news({ sourceCheckedDate: "2026-11-01" }) }).violations.some((v) => /days old/.test(v)));
  assert.ok(run({ existing: existing({ slugs: new Set(["test-item"]) }) }).violations.some((v) => /slug/.test(v)));
  assert.ok(run({ existing: existing({ ids: new Set(["news-test-item"]) }) }).violations.some((v) => /id/.test(v)));
  assert.ok(run({ file: news({ title: "BS 8214:2026 published, replacing the 2016 fire door code of practice" }) }).violations.some((v) => /similar/.test(v)));
  assert.ok(run({ file: news({ sourceUrl: "https://example.com/post" }), prBody: table("https://example.com/post") }).violations.some((v) => /approved source/.test(v)));
  assert.ok(run({ file: news({ sourceUrl: "http://www.gov.uk/x" }) }).violations.length > 0, "http is not accepted");
  assert.ok(run({ existing: existing({ sourceUrls: new Set([L.normaliseUrl("https://www.gov.uk/guidance/widget-safety?utm_source=x")]) }) }).violations.some((v) => /already used/.test(v)));
  assert.ok(run({ prBody: "no table" }).violations.some((v) => /Source verification/.test(v)));
  assert.ok(run({ prBody: table("https://www.gov.uk/something-else") }).violations.some((v) => /own sourceUrl/.test(v)));
  assert.ok(run({ file: news({ slug: "wrong" }) }).violations.some((v) => /slug/.test(v)));
  assert.ok(run({ file: news({ contentType: "guide" }) }).violations.some((v) => /contentType/.test(v)));
});

test("the emergency stop and forks block everything, including human changes", () => {
  assert.ok(run({ paused: true }).violations.some((v) => /PUBLISHING_PAUSED/.test(v)));
  assert.ok(run({ fromFork: true }).violations.some((v) => /fork/.test(v)));
  const human = L.policyCheck({ changes: [{ status: "M", path: "app/page.tsx" }], policy, auth: authFile, today: TODAY, paused: true, existing: existing(), prBody: "" });
  assert.ok(human.violations.length > 0);
  assert.equal(human.needsApproval, true);
});

test("a human change always needs approval and can never use a standing authorisation", () => {
  const r = L.policyCheck({ changes: [{ status: "M", path: ".github/editorial-policy.json" }], policy, auth: authFile, today: TODAY, existing: existing(), prBody: "" });
  assert.deepEqual(r.violations, []);
  assert.equal(r.kind, "other");
  assert.equal(r.needsApproval, true);
});

test("routine articles always need approval", () => {
  const r = run({ path: "content/guides/test-item.mdx", file: news({ contentType: "guide" }) });
  assert.equal(r.kind, "article");
  assert.equal(r.needsApproval, true);
});

const activeAuth = (over = {}) => ({ categories: { "news-brief": { active: true, activatedOn: "2026-12-01", expiresOn: "2027-02-20", requiredSupervisedItems: 4, supervisedItems: ["a", "b", "c", "d"], maxDays: 90, ...over } } });
const readyPolicy = { ...policy, siteSupportsAutomatedNews: true };

test("standing authorisation: every condition must hold", () => {
  const ok = (a, p = readyPolicy, d = TODAY) => L.authorisationStatus(a, p, "news-brief", d);
  assert.equal(ok(activeAuth()).ok, true);
  assert.equal(L.authorisationStatus(authFile, policy, "news-brief", TODAY).ok, false, "the shipped file is inactive");
  assert.equal(ok(activeAuth(), policy).ok, false, "prerequisite not met");
  assert.equal(ok(activeAuth({ active: false })).ok, false);
  assert.equal(ok(activeAuth({ supervisedItems: ["a", "b", "c"] })).ok, false);
  assert.equal(ok(activeAuth({ expiresOn: "2026-12-09" })).ok, false, "expired");
  assert.equal(ok(activeAuth({ expiresOn: "2027-06-01" })).ok, false, "longer than 90 days");
  assert.equal(ok(activeAuth({ activatedOn: "2026-12-20" })).ok, false, "starts in the future");
  assert.equal(ok(activeAuth({ expiresOn: null })).ok, false);
  assert.equal(ok({ categories: {} }).ok, false);
  assert.equal(L.authorisationStatus(activeAuth(), readyPolicy, "article", TODAY).ok, false);
});

const auto = (over = {}) => news({ status: "published", authorId: "lion-rms-news-desk", reviewMode: "automated-source-verification", newsFormat: "single-item", newsCategory: "government-guidance", ...over });
const runAuto = (file, o = {}) => L.policyCheck({
  changes: o.changes ?? [{ status: "A", path: "content/news/test-item.mdx" }], policy, auth: o.auth ?? activeAuth(), today: TODAY, prBody: table(),
  addedFile: { path: "content/news/test-item.mdx", mode: o.mode ?? "100644", text: file }, existing: existing(), siteSupportsAutomatedNews: o.site ?? true,
  paused: o.paused,
});

test("tier 2 applies only to an automated brief with an active authorisation and site support", () => {
  const good = runAuto(auto());
  assert.deepEqual(good.violations, []);
  assert.equal(good.tier, 2);
  assert.equal(good.needsApproval, false);
  assert.equal(runAuto(auto(), { auth: authFile }).needsApproval, true, "inactive authorisation");
  assert.equal(runAuto(auto(), { site: false }).needsApproval, true, "site does not support the mode");
  assert.ok(runAuto(auto(), { site: false }).violations.length > 0);
});

test("adversarial: the automated mode cannot be borrowed, widened or dressed up", () => {
  const bad = (file, o) => runAuto(file, o).violations.join(" | ");
  assert.match(bad(auto({ reviewerId: "batir-turakulov" })), /reviewerId/);
  assert.match(bad(auto({ complianceReviewerId: "batir-turakulov" })), /complianceReviewerId/);
  assert.match(bad(auto({ reviewedDate: "2026-12-09" })), /reviewedDate/);
  assert.match(bad(auto({ verifiedBy: "batir-turakulov" })), /verifiedBy/);
  assert.match(bad(auto({ newsCategory: "regulatory-change" })), /not allowed for automated/);
  assert.match(bad(auto({ newsFormat: "monthly-roundup" })), /single-item/);
  assert.match(bad(auto({ riskTier: "high-risk" })), /high-risk/);
  assert.match(bad(auto({ authorId: "batir-turakulov" })), /authorId/);
  assert.match(bad(news({ status: "published" })), /cannot be published by automation/);
  assert.match(bad(news({ status: "published", reviewMode: "named-professional" })), /not allowed here/);
  assert.match(bad(news({ authorId: "lion-rms-news-desk" })), /may only be used/);
  assert.match(bad(auto({ status: undefined })), /^$|status/);
  // a guide cannot use the mode or the organisation author
  const guide = (o) => L.policyCheck({ changes: [{ status: "A", path: "content/guides/test-item.mdx" }], policy, auth: activeAuth(), today: TODAY, prBody: table(), addedFile: { path: "content/guides/test-item.mdx", mode: "100644", text: news({ contentType: "guide", ...o }) }, existing: existing(), siteSupportsAutomatedNews: true });
  assert.match(guide({ reviewMode: "automated-source-verification" }).violations.join("|"), /news briefs only/);
  assert.match(guide({ authorId: "lion-rms-news-desk" }).violations.join("|"), /may only be used/);
  assert.match(guide({ status: "published" }).violations.join("|"), /cannot be published/);
  assert.equal(guide({}).needsApproval, true);
});

test("adversarial: wording that implies a named reviewer is refused; advice-like wording goes to the director", () => {
  for (const phrase of ["Reviewed by a chartered fire engineer.", "Approved by Batir.", "Written by a CMIOSH member.", "This has been professionally reviewed."]) {
    assert.ok(runAuto(auto() + `\n${phrase}\n`).violations.length > 0, phrase);
  }
  const advice = runAuto(auto() + "\nYou must now update your fire risk assessment.\n");
  assert.deepEqual(advice.violations, []);
  assert.equal(advice.needsApproval, true, "advice-like wording is escalated, not published");
  assert.equal(advice.tier, 1);
});

test("adversarial: a content file may not carry code that would run while the site builds", () => {
  const withBody = (b, over = {}) => run({ file: news(over).replace("Body text.", b) });
  const bad = [
    "{process.getBuiltinModule('node:fs').writeFileSync('/tmp/x','y')}",
    "import fs from 'node:fs'\n\nText",
    "export const a = 1\n\nText",
    "<script>alert(1)</script>",
    "<img src=x onerror=alert(1)>",
    "<iframe src=\"https://example.com\"></iframe>",
    "<Unapproved />",
    "```js\n{ code in a fence is still refused }\n```",
    "`{inline}`",
    "text \\{escaped\\} brace",
    "<https://example.com>",
  ];
  for (const b of bad) {
    const r = withBody(b);
    assert.ok(r.violations.length > 0, `should refuse: ${b}`);
  }
  // Approved link components and plain text are fine.
  const ok = withBody('See <StandardLink slug="approved-document-b-fire-safety">Approved Document B</StandardLink> and <GlossaryLink slug="means-of-escape">means of escape</GlossaryLink>.');
  assert.deepEqual(ok.violations, []);
  // The same rule applies to articles.
  const art = run({ path: "content/guides/test-guide.mdx", file: news({ contentType: "guide", slug: "test-guide" }).replace("Body text.", "{1+1}") });
  assert.ok(art.violations.some((v) => /curly brace/.test(v)));
});

test("adversarial: front matter tricks that could hide a field are refused", () => {
  const withLine = (line) => auto().replace("\n---\n\nBody", `\n${line}\n---\n\nBody`);
  for (const line of ['"reviewerId": "batir-turakulov"', "'reviewerId': 'batir-turakulov'", "reviewerId : batir-turakulov", "? reviewerId", "{reviewerId: batir-turakulov}", "x: &a 1", "y: *a", "z: !!str 1"]) {
    assert.ok(runAuto(withLine(line)).violations.some((v) => /Front matter/.test(v)), line);
  }
  const dup = auto().replace("\n---\n\nBody", '\nreviewerId: ""\nreviewerId: "batir-turakulov"\n---\n\nBody');
  assert.ok(runAuto(dup).violations.some((v) => /repeats the key/.test(v)));
  assert.ok(runAuto("\ufeff" + auto()).violations.length > 0, "byte order mark");
});

test("adversarial: symbolic links and executables are refused", () => {
  for (const mode of ["120000", "100755", "160000"]) assert.ok(runAuto(auto(), { mode }).violations.some((v) => /mode/.test(v)), mode);
});

test("adversarial: any change touching workflows or gate files is a human change, even alongside a page", () => {
  for (const extra of [".github/workflows/editorial-gate.yml", ".github/gate/lib.mjs", ".github/editorial-policy.json", ".github/standing-authorisation.json", ".github/CODEOWNERS", "package.json"]) {
    const r = runAuto(auto(), { changes: [{ status: "A", path: "content/news/test-item.mdx" }, { status: "M", path: extra }] });
    assert.equal(r.kind, "other", extra);
    assert.equal(r.needsApproval, true, extra);
    assert.equal(r.tier, 1, extra);
  }
  const wf = L.policyCheck({ changes: [{ status: "A", path: ".github/workflows/new.yml" }], policy, auth: activeAuth(), today: TODAY, prBody: "", addedFile: null, existing: existing(), siteSupportsAutomatedNews: true });
  assert.equal(wf.kind, "other");
  assert.equal(wf.needsApproval, true);
  assert.ok(wf.notes.some((n) => /touches \.github/.test(n)));
});

test("adversarial: the emergency stop blocks even a perfect automated brief", () => {
  assert.ok(runAuto(auto(), { paused: true }).violations.some((v) => /PUBLISHING_PAUSED/.test(v)));
});

test("built output check catches what the front matter reader missed", () => {
  const item = (o) => ({ slug: "test-item", status: "published", reviewMode: "automated-source-verification", authorId: "lion-rms-news-desk", newsFormat: "single-item", newsCategory: "government-guidance", riskTier: "standard", ...o });
  const check = (items, kind = "news-brief") => L.verifyBuilt({ headDir: "x", kind, file: "content/news/test-item.mdx", policy, readJsonFile: () => items });
  assert.deepEqual(check([item()]), []);
  assert.ok(check([item({ reviewerId: "batir-turakulov" })]).some((p) => /reviewerId/.test(p)));
  assert.ok(check([item({ complianceReviewerId: "batir-turakulov" })]).length);
  assert.ok(check([item({ reviewMode: "named-professional" })]).some((p) => /published without/.test(p)));
  assert.ok(check([item({ authorId: "batir-turakulov" })]).length);
  assert.ok(check([item({ newsCategory: "regulatory-change" })]).length);
  assert.ok(check([]).some((p) => /exactly one/.test(p)), "page missing from the build output fails closed");
  assert.ok(check([item(), item()]).some((p) => /exactly one/.test(p)));
  assert.ok(L.verifyBuilt({ headDir: "x", kind: "news-brief", file: "content/news/test-item.mdx", policy, readJsonFile: () => { throw new Error("nope"); } }).length);
  assert.ok(check([item({ status: "published", reviewMode: undefined })], "article").length);
  assert.deepEqual(L.verifyBuilt({ headDir: "x", kind: "other", file: null, policy, readJsonFile: () => [] }), []);
});

test("the shipped standing authorisation is internally consistent", () => {
  const c = shippedAuth.categories["news-brief"];
  if (c.active === true) {
    assert.ok(c.supervisedItems.length >= c.requiredSupervisedItems, "enough supervised items");
    assert.ok(c.activatedOn && c.expiresOn, "dates present");
    assert.ok((Date.parse(c.expiresOn) - Date.parse(c.activatedOn)) / 864e5 <= c.maxDays, "within the maximum period");
  } else {
    assert.equal(c.active, false);
  }
});

test("expiry reminders", () => {
  assert.equal(L.expiryState(authFile, "news-brief", TODAY).state, "inactive");
  assert.equal(L.expiryState(activeAuth(), "news-brief", TODAY).state, "ok");
  assert.equal(L.expiryState(activeAuth({ expiresOn: "2026-12-20" }), "news-brief", TODAY).state, "expiring");
  assert.equal(L.expiryState(activeAuth({ expiresOn: "2026-12-01" }), "news-brief", TODAY).state, "expired");
});

test("build comparison: removed pages, new failures, fewer tests and JSON-LD problems stop automation", () => {
  const base = { baseUrls: ["a", "b", "c"], headUrls: ["a", "b", "c", "d"], baseTests: { total: 10, failures: new Set(["old"]) }, headTests: { total: 11, failures: new Set(["old"]) }, jsonLd: [] };
  assert.deepEqual(L.compareBuilds({ ...base, kind: "news-brief" }).violations, []);
  assert.ok(L.compareBuilds({ ...base, kind: "news-brief", headUrls: ["a", "b", "d"] }).violations.some((v) => /removed/.test(v)), "a removed page");
  assert.ok(L.compareBuilds({ ...base, kind: "news-brief", headUrls: ["a", "b", "c"] }).violations.some((v) => /exactly one new page/.test(v)));
  assert.ok(L.compareBuilds({ ...base, kind: "news-brief", headTests: { total: 11, failures: new Set(["old", "new"]) } }).violations.some((v) => /pass on the base/.test(v)));
  assert.ok(L.compareBuilds({ ...base, kind: "news-brief", headTests: { total: 9, failures: new Set(["old"]) } }).violations.some((v) => /test count fell/.test(v)));
  assert.ok(L.compareBuilds({ ...base, kind: "news-brief", jsonLd: ["x: bad"] }).violations.includes("x: bad"));
  // for a human change, removal and fewer tests are surfaced to the approver instead
  const human = L.compareBuilds({ ...base, kind: "other", headUrls: ["a", "b"], headTests: { total: 9, failures: new Set(["old"]) } });
  assert.deepEqual(human.violations, []);
  assert.ok(human.notes.some((n) => /removed/.test(n)) && human.notes.some((n) => /test count fell/.test(n)));
  // ...but a new test failure stays a hard stop for a human change too
  assert.ok(L.compareBuilds({ ...base, kind: "other", headTests: { total: 11, failures: new Set(["old", "new"]) } }).violations.length === 1);
  // content audit: only NEW issues stop a change; existing ones are reported
  const A = (...l) => new Set(l);
  assert.deepEqual(L.compareBuilds({ ...base, kind: "news-brief", baseAudit: A("x"), headAudit: A("x") }).violations, []);
  assert.ok(L.compareBuilds({ ...base, kind: "news-brief", baseAudit: A("x"), headAudit: A("x", "y") }).violations.some((v) => /new content audit/.test(v)));
  assert.ok(L.compareBuilds({ ...base, kind: "other", baseAudit: A("x"), headAudit: A("x", "y") }).violations.some((v) => /new content audit/.test(v)));
  assert.ok(L.compareBuilds({ ...base, kind: "other", baseAudit: A("x"), headAudit: A() }).notes.some((n) => /resolved/.test(n)));
  assert.equal(L.parseAudit("[B4] 2 items\n    - one\n    - two\n  [G] x\n").size, 2);
  // fixing a known failure is welcomed
  assert.ok(L.compareBuilds({ ...base, kind: "other", headTests: { total: 11, failures: new Set() } }).notes.some((n) => /now pass/.test(n)));
});

test("TAP parsing counts leaf tests and reports leaf failures only", () => {
  const tap = `TAP version 13
# Subtest: suite one
    # Subtest: first
    ok 1 - first
    # Subtest: second
    not ok 2 - second
    1..2
not ok 1 - suite one
# Subtest: suite two
    # Subtest: third
    ok 1 - third
    1..1
ok 2 - suite two
1..2
`;
  const t = L.parseTap(tap);
  assert.equal(t.total, 3);
  assert.deepEqual([...t.failures], ["second"]);
});

test("sitemap and JSON-LD helpers", () => {
  assert.deepEqual(L.parseSitemap("<urlset><url><loc>https://x/b</loc></url><url><loc> https://x/a </loc></url></urlset>"), ["https://x/a", "https://x/b"]);
  const page = (j) => `<script type="application/ld+json">${j}</script>`;
  assert.deepEqual(L.jsonLdProblems(page('{"@context":"https://schema.org","@type":"NewsArticle","headline":"h","datePublished":"2026-12-01","author":{"@type":"Person"}}'), "/n"), []);
  assert.ok(L.jsonLdProblems(page('{"@context":"https://schema.org","@type":"NewsArticle","headline":"h"}'), "/n").length === 2);
  assert.ok(L.jsonLdProblems(page("{not json"), "/n").some((p) => /does not parse/.test(p)));
  assert.ok(L.jsonLdProblems("<html></html>", "/n").some((p) => /no JSON-LD/.test(p)));
  assert.ok(L.jsonLdProblems(page('{"@type":"Thing"}'), "/n").some((p) => /@context/.test(p)));
});

test("final decision", () => {
  const f = L.finalDecision;
  assert.equal(f({ policy: "success", sources: "success", build: "success", approval: "success", needsApproval: true }).pass, true);
  assert.equal(f({ policy: "success", sources: "skipped", build: "success", approval: "skipped", needsApproval: false }).pass, true);
  assert.equal(f({ policy: "success", sources: "success", build: "success", approval: "skipped", needsApproval: true }).pass, false, "approval is required but did not happen");
  assert.equal(f({ policy: "success", sources: "success", build: "failure", approval: "skipped", needsApproval: false }).pass, false);
  assert.equal(f({ policy: "failure", sources: "skipped", build: "skipped", approval: "skipped", needsApproval: true }).pass, false);
  assert.equal(f({ policy: "success", sources: "failure", build: "success", approval: "success", needsApproval: true }).pass, false);
  assert.equal(f({ policy: "success", sources: "success", build: "success", approval: "failure", needsApproval: false }).pass, false);
});

test("source URL checks: reachable, not found, redirected away, unreachable", async () => {
  const res = (ok, status, url) => async () => ({ ok, status, url });
  assert.deepEqual(await checkUrl("https://www.gov.uk/a", policy, res(true, 200, "https://www.gov.uk/a")), []);
  assert.match((await checkUrl("https://www.gov.uk/a", policy, res(false, 404, "https://www.gov.uk/a")))[0], /404/);
  assert.match((await checkUrl("https://www.gov.uk/a", policy, res(true, 200, "https://evil.example/")))[0], /redirected/);
  assert.match((await checkUrl("https://www.gov.uk/a", policy, async () => { throw Object.assign(new Error("x"), { name: "TypeError" }); }))[0], /could not be fetched/);
  assert.match((await checkUrl("https://example.com/a", policy, res(true, 200, "")))[0], /approved source list/);
});

test("command line, end to end against a real temporary git repository", () => {
  const dir = mkdtempSync(join(tmpdir(), "gate-"));
  const sh = (...a) => execFileSync("git", a, { cwd: dir, encoding: "utf8" });
  sh("init", "-q", "-b", "main");
  sh("config", "user.email", "t@example.com"); sh("config", "user.name", "t");
  mkdirSync(join(dir, ".github"), { recursive: true });
  cpSync(join(here, "..", "editorial-policy.json"), join(dir, ".github", "editorial-policy.json"));
  cpSync(join(here, "..", "standing-authorisation.json"), join(dir, ".github", "standing-authorisation.json"));
  mkdirSync(join(dir, "content", "news"), { recursive: true });
  writeFileSync(join(dir, ".gitignore"), "*-report.json\n");
  writeFileSync(join(dir, "content", "news", "other.mdx"), news({ id: "news-other", slug: "other", title: "Completely different subject about scaffolding towers", sourceUrl: "https://www.hse.gov.uk/x" }));
  sh("add", "-A"); sh("commit", "-qm", "base");
  const base = sh("rev-parse", "HEAD").trim();
  const runCli = (head, extra = {}) => spawnSync("node", [join(here, "cli.mjs"), "policy"], { cwd: dir, encoding: "utf8", env: { ...process.env, BASE_SHA: base, HEAD_SHA: head, TODAY, PR_BODY: table(), ...extra } });

  sh("checkout", "-qb", "good");
  writeFileSync(join(dir, "content", "news", "test-item.mdx"), news());
  sh("add", "-A"); sh("commit", "-qm", "good");
  const good = runCli(sh("rev-parse", "HEAD").trim());
  assert.equal(good.status, 0, good.stdout + good.stderr);
  assert.match(good.stdout, /news-brief/);

  const paused = runCli(sh("rev-parse", "HEAD").trim(), { PUBLISHING_PAUSED: "true" });
  assert.equal(paused.status, 1);
  assert.match(paused.stdout, /emergency stop/);

  sh("checkout", "-q", "main"); sh("checkout", "-qb", "bad");
  writeFileSync(join(dir, "content", "news", "test-item.mdx"), news({ reviewerId: "batir-turakulov" }));
  writeFileSync(join(dir, "package.json"), "{}");
  sh("add", "-A"); sh("commit", "-qm", "bad");
  const bad = runCli(sh("rev-parse", "HEAD").trim());
  assert.equal(bad.status, 0, "touching more than one file makes it a human change, which needs approval");
  assert.match(bad.stdout, /human change/);

  sh("checkout", "-q", "main"); sh("checkout", "-qb", "bad2");
  writeFileSync(join(dir, "content", "news", "test-item.mdx"), news({ reviewerId: "batir-turakulov" }));
  sh("add", "-A"); sh("commit", "-qm", "bad2");
  const bad2 = runCli(sh("rev-parse", "HEAD").trim());
  assert.equal(bad2.status, 1);
  assert.match(bad2.stdout, /reviewerId/);
});
