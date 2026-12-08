// Editorial gate: pure functions, no dependencies, no network, no side effects.
// Everything that touches git, the network or the file system lives in cli.mjs,
// so these can be unit tested exhaustively.

const DAY_MS = 86_400_000;

export function toDay(value) {
  if (typeof value !== "string") return null;
  const m = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
}

export function daysBetween(a, b) {
  return Math.round((Date.parse(b) - Date.parse(a)) / DAY_MS);
}

// ---------------------------------------------------------------------------
// Front matter: top-level `key: value` lines only, which is all the checks need.
// ---------------------------------------------------------------------------
export function parseFrontmatter(text) {
  const m = text.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!m) return { data: null, body: text };
  const data = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([A-Za-z][A-Za-z0-9_]*):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^".*"$/.test(v) || /^'.*'$/.test(v)) v = v.slice(1, -1);
    data[kv[1]] = v;
  }
  return { data, body: text.slice(m[0].length) };
}

export function hostOf(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" ? u.hostname.toLowerCase() : null;
  } catch {
    return null;
  }
}

export function hostAllowed(url, domains) {
  const h = hostOf(url);
  if (!h) return false;
  return domains.some((d) => h === d || h.endsWith("." + d));
}

export function normaliseUrl(url) {
  try {
    const u = new URL(url);
    u.hash = "";
    for (const k of [...u.searchParams.keys()]) if (/^utm_/i.test(k)) u.searchParams.delete(k);
    return (u.hostname.toLowerCase() + u.pathname.replace(/\/+$/, "") + u.search).toLowerCase();
  } catch {
    return String(url).toLowerCase();
  }
}

const STOP = new Set(["the", "a", "an", "of", "and", "to", "in", "for", "on", "by", "is", "are", "with", "as", "at", "its", "new"]);
export function tokens(text) {
  return new Set(
    String(text).toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((t) => t && !STOP.has(t))
  );
}
export function similarity(a, b) {
  const A = tokens(a), B = tokens(b);
  if (A.size === 0 || B.size === 0) return 0;
  let inter = 0;
  for (const t of A) if (B.has(t)) inter++;
  return inter / (A.size + B.size - inter);
}

// ---------------------------------------------------------------------------
// Standing authorisation (Tier 2). Returns { ok, reason }.
// ---------------------------------------------------------------------------
export function authorisationStatus(auth, policy, category, today) {
  const c = auth?.categories?.[category];
  if (!c) return { ok: false, reason: `no standing authorisation recorded for ${category}` };
  if (policy?.tier2?.category !== category) return { ok: false, reason: `${category} is not a Tier 2 category in the policy` };
  if (!policy.tier2.prerequisites || policy.tier2.prerequisites.nonHumanReviewerModeImplemented !== true) {
    return { ok: false, reason: "prerequisite not met: no approved 'automatically verified, not professionally reviewed' mode exists" };
  }
  if (c.active !== true) return { ok: false, reason: "standing authorisation is not active" };
  const on = toDay(c.activatedOn), exp = toDay(c.expiresOn);
  if (!on || !exp) return { ok: false, reason: "activation or expiry date is missing" };
  if (today < on) return { ok: false, reason: "authorisation starts in the future" };
  if (today > exp) return { ok: false, reason: `authorisation expired on ${exp}` };
  if (daysBetween(on, exp) > (c.maxDays ?? 90)) return { ok: false, reason: `authorisation runs longer than ${c.maxDays ?? 90} days` };
  const n = Array.isArray(c.supervisedItems) ? c.supervisedItems.length : 0;
  if (n < (c.requiredSupervisedItems ?? 4)) return { ok: false, reason: `only ${n} of ${c.requiredSupervisedItems ?? 4} supervised items recorded` };
  return { ok: true, reason: "active" };
}

export function expiryState(auth, category, today, warnDays = 14) {
  const c = auth?.categories?.[category];
  if (!c || c.active !== true) return { state: "inactive" };
  const exp = toDay(c.expiresOn);
  if (!exp) return { state: "invalid" };
  const left = daysBetween(today, exp);
  if (left < 0) return { state: "expired", daysLeft: left };
  if (left <= warnDays) return { state: "expiring", daysLeft: left };
  return { state: "ok", daysLeft: left };
}

// ---------------------------------------------------------------------------
// Source verification table in the pull request description.
// ---------------------------------------------------------------------------
export function parseSourceTable(prBody) {
  const body = String(prBody ?? "").replace(/\r\n/g, "\n");
  const idx = body.search(/^#{1,4}\s*Source verification\s*$/im);
  if (idx < 0) return [];
  const rest = body.slice(idx).split("\n").slice(1);
  const rows = [];
  for (const line of rest) {
    if (/^#{1,4}\s/.test(line)) break;
    if (!line.trim().startsWith("|") || /^\|\s*:?-{2,}/.test(line.trim())) continue;
    const cells = line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
    const url = cells.map((c) => (c.match(/https:\/\/[^\s)>\]]+/) || [])[0]).find(Boolean);
    if (url && cells.length >= 3) rows.push({ claim: cells[0], url, checked: toDay(cells[cells.length - 1]) });
  }
  return rows;
}

// ---------------------------------------------------------------------------
// Classification and policy checks.
// changes: [{ status: 'A'|'M'|'D'|'R', path }]
// ---------------------------------------------------------------------------
export function classify(changes, policy) {
  if (changes.length === 1 && changes[0].status === "A") {
    for (const [name, rule] of Object.entries(policy.automationPaths)) {
      if (new RegExp(rule.newFilePattern).test(changes[0].path)) return { kind: name, rule };
    }
  }
  return { kind: "other", rule: null };
}

/**
 * ctx = {
 *   changes, policy, auth, today, paused, fromFork,
 *   addedFile: { path, text } | null,      // the single added file, for editorial kinds
 *   existing: { slugs:Set, ids:Set, titles:string[], sourceUrls:Set },  // same collection on the base branch
 *   prBody
 * }
 * returns { kind, tier, needsApproval, violations:[], notes:[] }
 */
export function policyCheck(ctx) {
  const { changes, policy, auth, today } = ctx;
  const violations = [];
  const notes = [];
  const { kind, rule } = classify(changes, policy);

  if (ctx.paused) violations.push("PUBLISHING_PAUSED is set: the emergency stop is on, so no pull request can pass the gate until it is cleared.");
  if (ctx.fromFork) violations.push("Pull request comes from a fork. Forks are never eligible for automation.");
  if (changes.length === 0) violations.push("Pull request changes no files.");

  if (kind === "other") {
    notes.push(`Changes ${changes.length} file(s) outside the automation paths, so this is a human change: it needs the director's approval and may not use a standing authorisation.`);
    if (changes.some((c) => String(c.path || c.file || "").startsWith(".github/"))) {
      notes.push("This change touches .github/ (workflows, gate scripts or policy). It can never be automatic and must be read line by line before approval.");
    }
    return { kind, tier: 1, needsApproval: true, violations, notes };
  }

  const file = ctx.addedFile;
  if (!file) {
    violations.push("The added file could not be read.");
    return { kind, tier: 1, needsApproval: true, violations, notes };
  }
  const { data, body } = parseFrontmatter(file.text);
  if (!data) {
    violations.push("The added file has no front matter.");
    return { kind, tier: 1, needsApproval: true, violations, notes };
  }

  const slug = file.path.split("/").pop().replace(/\.mdx$/, "");
  const expectedType = rule.collection === "news" ? "news" : "guide";
  if (data.slug !== slug) violations.push(`slug "${data.slug}" does not match the file name "${slug}".`);
  if (data.contentType && data.contentType !== expectedType) violations.push(`contentType "${data.contentType}" does not match the folder (${expectedType}).`);
  if (!data.title) violations.push("title is missing.");

  for (const key of policy.forbiddenFrontmatterForAutomation) {
    if (key in data && data[key] !== "") violations.push(`"${key}" is set. Automation may not name a reviewer or record a review: that is the director's own sign-off.`);
  }

  const published = toDay(data.publishedDate);
  if (!published) violations.push("publishedDate is missing or invalid.");
  else if (published > today) violations.push(`publishedDate ${published} is in the future.`);

  // Duplicates
  if (ctx.existing.slugs.has(data.slug)) violations.push(`slug "${data.slug}" already exists.`);
  if (data.id && ctx.existing.ids.has(data.id)) violations.push(`id "${data.id}" already exists.`);
  for (const t of ctx.existing.titles) {
    const s = similarity(data.title ?? "", t);
    if (s >= policy.duplicateTitleSimilarity) {
      violations.push(`title is ${Math.round(s * 100)}% similar to an existing page: "${t}".`);
      break;
    }
  }

  // Sources
  const rows = parseSourceTable(ctx.prBody);
  if (kind === "news-brief") {
    if (!data.sourceUrl) violations.push("sourceUrl is missing.");
    else {
      if (!hostAllowed(data.sourceUrl, policy.sourceDomains)) violations.push(`sourceUrl host is not on the approved source list: ${data.sourceUrl}`);
      if (ctx.existing.sourceUrls.has(normaliseUrl(data.sourceUrl))) violations.push("this source URL is already used by an existing news item.");
    }
    const checked = toDay(data.sourceCheckedDate);
    if (!checked) violations.push("sourceCheckedDate is missing or invalid.");
    else if (checked > today) violations.push(`sourceCheckedDate ${checked} is in the future.`);
    else if (daysBetween(checked, today) > policy.maxSourceCheckAgeDays) violations.push(`sourceCheckedDate ${checked} is more than ${policy.maxSourceCheckAgeDays} days old.`);
  }
  if (rows.length === 0) violations.push('The pull request description needs a "Source verification" table (claim | source URL | date checked).');
  else {
    for (const r of rows) {
      if (!hostAllowed(r.url, policy.sourceDomains)) violations.push(`claim source is not on the approved list: ${r.url}`);
      if (!r.checked) violations.push(`claim "${r.claim}" has no valid date checked.`);
    }
    if (data.sourceUrl && !rows.some((r) => normaliseUrl(r.url) === normaliseUrl(data.sourceUrl))) {
      violations.push("the Source verification table does not include the page's own sourceUrl.");
    }
  }

  // Tier 2 only ever applies to the nominated category.
  let tier = 1;
  let needsApproval = true;
  if (kind === policy.tier2.category) {
    const status = authorisationStatus(auth, policy, kind, today);
    if (status.ok) {
      if (!body.includes(policy.tier2.disclosureText)) {
        violations.push("the required disclosure line is missing from the page body.");
      } else {
        tier = 2;
        needsApproval = false;
      }
    } else {
      notes.push(`Standing authorisation not usable: ${status.reason}. This item needs the director's approval.`);
    }
  } else {
    notes.push("Routine technical articles need the director's approval.");
  }
  return { kind, tier, needsApproval, violations, notes };
}

// ---------------------------------------------------------------------------
// Build-side comparisons.
// ---------------------------------------------------------------------------
export function parseSitemap(xml) {
  return [...String(xml).matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]).sort();
}

/** Test runner TAP output -> { total, failures:Set<string> } (leaf failures only). */
export function parseTap(text) {
  const failures = new Set();
  let total = 0;
  const leafs = [];
  for (const line of String(text).split("\n")) {
    const m = line.match(/^(\s*)(not ok|ok) \d+ - (.*?)(?: # (?:SKIP|TODO).*)?$/);
    if (m) leafs.push({ depth: m[1].length, ok: m[2] === "ok", name: m[3] });
  }
  // TAP prints a parent after its children, one indentation level (4 spaces) shallower.
  const isParent = new Array(leafs.length).fill(false);
  for (let i = 0; i < leafs.length; i++) {
    for (let j = i - 1; j >= 0 && leafs[j].depth > leafs[i].depth; j--) {
      if (leafs[j].depth === leafs[i].depth + 4) isParent[i] = true;
    }
  }
  for (let i = 0; i < leafs.length; i++) {
    if (isParent[i]) continue;
    total++;
    if (!leafs[i].ok) failures.add(leafs[i].name);
  }
  return { total, failures };
}

/** Content audit output -> Set of issue lines (the indented "- ..." lines). */
export function parseAudit(text) {
  return new Set(String(text).split("\n").filter((l) => /^\s{4}- /.test(l)).map((l) => l.trim()));
}

/** Extract JSON-LD blocks from built HTML and check them. Returns problems[]. */
export function jsonLdProblems(html, label) {
  const problems = [];
  const blocks = [...String(html).matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (blocks.length === 0) return [`${label}: no JSON-LD found.`];
  for (const raw of blocks) {
    let json;
    try {
      json = JSON.parse(raw);
    } catch {
      problems.push(`${label}: a JSON-LD block does not parse.`);
      continue;
    }
    const nodes = Array.isArray(json) ? json : json["@graph"] ? json["@graph"] : [json];
    for (const n of nodes) {
      if (!n || typeof n !== "object") continue;
      if (!n["@type"]) problems.push(`${label}: a JSON-LD node has no @type.`);
      const types = [].concat(n["@type"] ?? []);
      if (types.some((t) => t === "NewsArticle" || t === "Article")) {
        for (const f of ["headline", "datePublished", "author"]) if (!n[f]) problems.push(`${label}: ${types[0]} is missing ${f}.`);
      }
    }
    if (!Array.isArray(json) && !json["@context"] && !json["@graph"]) problems.push(`${label}: JSON-LD has no @context.`);
  }
  return problems;
}

/**
 * Compare head with base.
 * input = { kind, baseUrls:[], headUrls:[], baseTests:{total,failures}, headTests:{total,failures}, jsonLd:[problems] }
 * returns { violations:[], notes:[] }  (violations fail the gate; notes go to the approval summary)
 */
export function compareBuilds(input) {
  const violations = [];
  const notes = [];
  const base = new Set(input.baseUrls), head = new Set(input.headUrls);
  const removed = [...base].filter((u) => !head.has(u));
  const added = [...head].filter((u) => !base.has(u));
  const automated = input.kind !== "other";

  if (removed.length) {
    const msg = `${removed.length} page(s) removed from the sitemap: ${removed.slice(0, 10).join(", ")}${removed.length > 10 ? " …" : ""}`;
    (automated ? violations : notes).push(msg);
  }
  if (automated && added.length !== 1) violations.push(`expected exactly one new page, found ${added.length}.`);
  if (added.length) notes.push(`New pages: ${added.slice(0, 10).join(", ")}`);

  const newFailures = [...input.headTests.failures].filter((n) => !input.baseTests.failures.has(n));
  if (newFailures.length) violations.push(`${newFailures.length} test(s) fail that pass on the base branch: ${newFailures.slice(0, 10).join("; ")}`);
  const fixed = [...input.baseTests.failures].filter((n) => !input.headTests.failures.has(n));
  if (fixed.length) notes.push(`${fixed.length} test(s) that fail on the base branch now pass.`);
  if (input.headTests.total < input.baseTests.total) {
    const msg = `test count fell from ${input.baseTests.total} to ${input.headTests.total}.`;
    (automated ? violations : notes).push(msg);
  }
  notes.push(`Known failing on the base branch (not caused by this change): ${input.baseTests.failures.size}.`);

  const baseAudit = input.baseAudit ?? new Set(), headAudit = input.headAudit ?? new Set();
  const newAudit = [...headAudit].filter((l) => !baseAudit.has(l));
  if (newAudit.length) violations.push(`${newAudit.length} new content audit issue(s): ${newAudit.slice(0, 5).join(" | ")}${newAudit.length > 5 ? " …" : ""}`);
  const fixedAudit = [...baseAudit].filter((l) => !headAudit.has(l));
  if (fixedAudit.length) notes.push(`${fixedAudit.length} content audit issue(s) on the base branch are resolved.`);
  notes.push(`Content audit issues already present on the base branch (not caused by this change): ${baseAudit.size}.`);

  for (const p of input.jsonLd) violations.push(p);
  return { violations, notes, added, removed };
}

/** Final decision for the gate job. results are 'success'|'failure'|'skipped'|'cancelled'. */
export function finalDecision({ policy, sources, build, approval, needsApproval }) {
  const reasons = [];
  if (policy !== "success") reasons.push(`policy check: ${policy}`);
  if (!["success", "skipped"].includes(sources)) reasons.push(`source verification: ${sources}`);
  if (build !== "success") reasons.push(`build and regression checks: ${build}`);
  if (needsApproval) {
    if (approval !== "success") reasons.push(`director's approval: ${approval}`);
  } else if (!["skipped", "success"].includes(approval)) {
    reasons.push(`director's approval: ${approval}`);
  }
  return { pass: reasons.length === 0, reasons };
}
