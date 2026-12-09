#!/usr/bin/env node
// Editorial gate command line. Run from a checkout of the TRUSTED base branch.
// Never executes anything from the pull request: it only reads it through git.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, appendFileSync, existsSync } from "node:fs";
import {
  parseFrontmatter, normaliseUrl, hostAllowed, hostOf, policyCheck, parseSitemap, parseTap,
  jsonLdProblems, parseAudit, compareBuilds, finalDecision, expiryState, parseSourceTable,
  verifyBuilt,
} from "./lib.mjs";

const [, , cmd, ...args] = process.argv;
const env = process.env;
const today = env.TODAY || new Date().toISOString().slice(0, 10);
const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
const readJson = (p) => JSON.parse(readFileSync(p, "utf8"));
const out = (k, v) => env.GITHUB_OUTPUT && appendFileSync(env.GITHUB_OUTPUT, `${k}=${v}\n`);
const outMulti = (k, text) => env.GITHUB_OUTPUT && appendFileSync(env.GITHUB_OUTPUT, `${k}<<GATE_EOF\n${text}\nGATE_EOF\n`);
const summary = (text) => env.GITHUB_STEP_SUMMARY && appendFileSync(env.GITHUB_STEP_SUMMARY, `${text}\n`);
const flag = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };

function changedFiles(base, head) {
  return git("diff", "--name-status", "--no-renames", `${base}...${head}`)
    .split("\n").filter(Boolean).map((l) => { const [status, ...p] = l.split("\t"); return { status: status[0], path: p.join("\t") }; });
}

function existingCollection(base, collection) {
  const ex = { slugs: new Set(), ids: new Set(), titles: [], sourceUrls: new Set() };
  const files = git("ls-tree", "-r", "--name-only", base, `content/${collection}`).split("\n").filter((f) => f.endsWith(".mdx"));
  for (const f of files) {
    const { data } = parseFrontmatter(git("show", `${base}:${f}`));
    if (!data) continue;
    if (data.slug) ex.slugs.add(data.slug);
    if (data.id) ex.ids.add(data.id);
    if (data.title) ex.titles.push(data.title);
    if (data.sourceUrl) ex.sourceUrls.add(normaliseUrl(data.sourceUrl));
  }
  return ex;
}

async function main() {
  // sitemap and tap only parse build output, so they must work without the policy files
  // (the base branch may not have them yet).
  const needsConfig = !["sitemap", "tap"].includes(cmd);
  const policy = needsConfig ? readJson(".github/editorial-policy.json") : null;
  const auth = needsConfig ? readJson(".github/standing-authorisation.json") : null;

  if (cmd === "policy") {
    const base = env.BASE_SHA, head = env.HEAD_SHA;
    const changes = changedFiles(base, head);
    const prBody = existsSync(env.PR_BODY_FILE || "") ? readFileSync(env.PR_BODY_FILE, "utf8") : env.PR_BODY || "";
    let addedFile = null, existing = { slugs: new Set(), ids: new Set(), titles: [], sourceUrls: new Set() };
    if (changes.length === 1 && changes[0].status === "A") {
      const rule = Object.values(policy.automationPaths).find((r) => new RegExp(r.newFilePattern).test(changes[0].path));
      if (rule) {
        const entry = git("ls-tree", head, "--", changes[0].path).trim();
        addedFile = { path: changes[0].path, mode: entry.split(/\s+/)[0] || null, text: git("show", `${head}:${changes[0].path}`) };
        existing = existingCollection(base, rule.collection);
      }
    }
    // Does the BASE branch's site understand the automated mode? Read from git, never from a flag.
    let siteSupportsAutomatedNews = false;
    try {
      const support = policy.automatedNews.siteSupport;
      const src = git("show", `${base}:${support.file}`);
      siteSupportsAutomatedNews = support.markers.every((m) => src.includes(m));
    } catch { siteSupportsAutomatedNews = false; }
    const res = policyCheck({
      changes, policy, auth, today, prBody, addedFile, existing, siteSupportsAutomatedNews,
      paused: String(env.PUBLISHING_PAUSED || "").toLowerCase() === "true",
      fromFork: String(env.FROM_FORK || "").toLowerCase() === "true",
    });
    const report = { ...res, changed: changes, file: addedFile?.path ?? null };
    writeFileSync("policy-report.json", JSON.stringify(report, null, 2));
    out("kind", res.kind); out("tier", res.tier); out("needs_approval", res.needsApproval);
    out("editorial", res.kind !== "other"); out("file", addedFile?.path ?? "");
    const text = render(report, "Policy");
    outMulti("policy_report", text); summary(text);
    console.log(text);
    process.exit(res.violations.length ? 1 : 0);
  }

  if (cmd === "sources") {
    const problems = [];
    if (env.KIND && env.KIND !== "other" && env.FILE) {
      const { data } = parseFrontmatter(git("show", `${env.HEAD_SHA}:${env.FILE}`));
      const urls = new Set([data?.sourceUrl, ...parseSourceTable(env.PR_BODY || "").map((r) => r.url)].filter(Boolean));
      for (const url of urls) problems.push(...(await checkUrl(url, policy, globalThis.fetch)));
    }
    const text = problems.length ? ["### Source verification", "", "**Stops publication:**", ...problems.map((p) => `- ${p}`)].join("\n") : "### Source verification\n\nAll cited sources resolve.";
    outMulti("sources_report", text); summary(text);
    console.log(text);
    process.exit(problems.length ? 1 : 0);
  }

  if (cmd === "verify-built") {
    // Authoritative check on what the site build actually parsed, independent of the gate's
    // own simple front matter reader. args: <head dir> ; env KIND, FILE.
    const problems = verifyBuilt({ headDir: args[0], kind: env.KIND, file: env.FILE, policy, readJsonFile: (f) => JSON.parse(readFileSync(f, "utf8")) });
    const text = problems.length ? ["### Built output check", "", "**Stops publication:**", ...problems.map((p) => `- ${p}`)].join("\n") : "### Built output check\n\nThe built page matches the policy.";
    summary(text);
    console.log(text);
    process.exit(problems.length ? 1 : 0);
  }

  if (cmd === "sitemap") {
    const urls = parseSitemap(readFileSync(`${args[0]}/.next/server/app/sitemap.xml.body`, "utf8"));
    if (urls.length < 10) { console.error("sitemap looks empty"); process.exit(1); }
    console.log(urls.join("\n"));
    return;
  }

  if (cmd === "tap") {
    const t = parseTap(readFileSync(args[0], "utf8"));
    console.log(JSON.stringify({ total: t.total, failures: [...t.failures] }));
    return;
  }

  if (cmd === "compare") {
    const lines = (p) => readFileSync(p, "utf8").split("\n").filter(Boolean);
    const tests = (p) => { const j = readJson(p); return { total: j.total, failures: new Set(j.failures) }; };
    const kind = flag("kind") || "other";
    const baseUrls = lines(flag("base-urls")), headUrls = lines(flag("head-urls"));
    const added = headUrls.filter((u) => !baseUrls.includes(u));
    const jsonLd = [];
    for (const u of added) {
      const route = new URL(u).pathname.replace(/\/$/, "") || "/index";
      const f = `${flag("head-dir")}/.next/server/app${route}.html`;
      jsonLd.push(...(existsSync(f) ? jsonLdProblems(readFileSync(f, "utf8"), route) : [`${route}: built page not found.`]));
    }
    const audit = (p) => parseAudit(readFileSync(p, "utf8"));
    const res = compareBuilds({ kind, baseUrls, headUrls, baseTests: tests(flag("base-tests")), headTests: tests(flag("head-tests")), baseAudit: audit(flag("base-audit")), headAudit: audit(flag("head-audit")), jsonLd });
    const text = render(res, "Build and regression");
    outMulti("build_report", text); summary(text);
    console.log(text);
    process.exit(res.violations.length ? 1 : 0);
  }

  if (cmd === "decide") {
    const d = finalDecision({
      policy: env.R_POLICY, sources: env.R_SOURCES, build: env.R_BUILD, approval: env.R_APPROVAL,
      needsApproval: String(env.NEEDS_APPROVAL) === "true",
    });
    console.log(d.pass ? "Gate passed." : `Gate failed:\n${d.reasons.map((r) => `- ${r}`).join("\n")}`);
    process.exit(d.pass ? 0 : 1);
  }

  if (cmd === "expiry") {
    const e = expiryState(auth, policy.tier2.category, today);
    console.log(JSON.stringify(e));
    out("state", e.state); out("days_left", e.daysLeft ?? "");
    return;
  }

  console.error("usage: cli.mjs policy|sources|sitemap <dir>|tap <file>|compare|decide|expiry");
  process.exit(2);
}

function render(r, title) {
  const lines = [`### ${title}`];
  if (r.kind) lines.push(`Classified as **${r.kind}**, tier ${r.tier}${r.needsApproval ? ", director's approval required" : ", standing authorisation applies"}.`);
  if (r.violations?.length) lines.push("", "**Stops publication:**", ...r.violations.map((v) => `- ${v}`));
  if (r.notes?.length) lines.push("", "**Notes:**", ...r.notes.map((n) => `- ${n}`));
  if (!r.violations?.length) lines.push("", "No violations.");
  return lines.join("\n");
}

async function checkUrl(url, policy, fetchFn) {
  const problems = [];
  if (!hostAllowed(url, policy.sourceDomains)) return [`${url}: host is not on the approved source list.`];
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 20000);
    const res = await fetchFn(url, { redirect: "follow", signal: ctl.signal, headers: { "user-agent": "lion-rms-editorial-gate/1" } });
    clearTimeout(timer);
    if (!res.ok) problems.push(`${url}: returned HTTP ${res.status}.`);
    else if (!hostAllowed(res.url || url, policy.sourceDomains)) problems.push(`${url}: redirected to ${hostOf(res.url)}, which is not on the approved source list.`);
  } catch (e) {
    problems.push(`${url}: could not be fetched (${e.name}).`);
  }
  return problems;
}

export { checkUrl };
if (import.meta.url === `file://${process.argv[1]}`) main().catch((e) => { console.error(e); process.exit(2); });
