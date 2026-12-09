// Deployment verification. Confirms that the commit on main was deployed to production
// and that every page it added is publicly reachable. It changes nothing on the site:
// it only reads, and opens (or closes) one GitHub issue per commit, which notifies the owner.
//
// Run by .github/workflows/deploy-verification.yml.

const SITE = process.env.SITE_URL || "https://www.lionrms.uk";
const PROD_ENV = process.env.PRODUCTION_ENVIRONMENT || "Production – lion-rms-website";
const REPO = process.env.GITHUB_REPOSITORY;
const TOKEN = process.env.GH_TOKEN;
const WAIT_MINUTES = Number(process.env.DEPLOY_WAIT_MINUTES || 15);

/** Pure decision on the deployment records for one commit. */
export function evaluateDeployments({ deployments, ageMinutes, waitMinutes = WAIT_MINUTES }) {
  const states = deployments.map((d) => d.state).filter(Boolean);
  if (states.includes("success")) return { state: "deployed" };
  if (states.some((s) => s === "failure" || s === "error")) {
    return { state: "problem", reason: `Vercel reported the production deployment as ${states.find((s) => s === "failure" || s === "error")}.` };
  }
  if (ageMinutes <= waitMinutes) return { state: "waiting", reason: `No finished production deployment yet; the commit is ${Math.round(ageMinutes)} minute(s) old.` };
  return {
    state: "problem",
    reason: states.length
      ? `The production deployment is still "${states[0]}" ${Math.round(ageMinutes)} minutes after the commit.`
      : `No production deployment exists ${Math.round(ageMinutes)} minutes after the commit. Vercel may not have started the build.`,
  };
}

/** Pure: the public path for an added content file, or null when it is not an article. */
export function publicPathFor(file, text) {
  const m = /^content\/(news|guides)\/[^/]+\.mdx$/.exec(file);
  if (!m) return null;
  const slug = (/^slug:\s*"?([a-z0-9-]+)"?\s*$/m.exec(text) || [])[1];
  return slug ? `/${m[1]}/${slug}` : null;
}

/** Pure: what a published article page must contain. */
export function pageProblems(path, html) {
  const problems = [];
  if (!html.includes(`rel="canonical" href="${SITE}${path}"`)) problems.push(`${path}: canonical link is missing or wrong`);
  if (!/<title>[^<]{10,}<\/title>/.test(html)) problems.push(`${path}: page title is missing`);
  if (!html.includes("application/ld+json")) problems.push(`${path}: structured data is missing`);
  return problems;
}

async function gh(path, init = {}) {
  const res = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
    ...init,
    headers: { authorization: `Bearer ${TOKEN}`, accept: "application/vnd.github+json", "x-github-api-version": "2022-11-28", ...(init.headers || {}) },
  });
  if (!res.ok && res.status !== 404) throw new Error(`GitHub ${path}: ${res.status}`);
  return res.status === 404 ? null : res.json();
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function fetchPage(url) {
  let last = "no response";
  for (let i = 0; i < 6; i++) {
    try {
      const res = await fetch(`${url}${url.includes("?") ? "&" : "?"}verify=${Date.now()}`, { redirect: "manual", headers: { "cache-control": "no-cache" } });
      if (res.status === 200) return { html: await res.text() };
      last = `HTTP ${res.status}`;
    } catch (e) { last = String(e.message || e); }
    await sleep(20000);
  }
  return { error: last };
}

async function main() {
  const event = process.env.GITHUB_EVENT_NAME;
  const head = await gh("/commits/main");
  let sha = head.sha;
  if (event === "deployment_status") {
    const payload = JSON.parse((await import("node:fs")).readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
    if (payload.deployment?.environment !== PROD_ENV) { console.log("Not the production environment; nothing to check."); return; }
    if (payload.deployment.ref !== "main" && payload.deployment.sha !== sha) { console.log("Not a main commit; nothing to check."); return; }
    sha = payload.deployment.sha;
  }
  const commit = await gh(`/commits/${sha}`);
  const ageMinutes = (Date.now() - new Date(commit.commit.committer.date).getTime()) / 60000;

  const list = (await gh(`/deployments?sha=${sha}&environment=${encodeURIComponent(PROD_ENV)}`)) || [];
  const deployments = [];
  for (const d of list) {
    const statuses = (await gh(`/deployments/${d.id}/statuses?per_page=1`)) || [];
    deployments.push({ id: d.id, state: statuses[0]?.state ?? "pending" });
  }
  const verdict = evaluateDeployments({ deployments, ageMinutes });
  const problems = [];
  if (verdict.state === "waiting") { console.log(verdict.reason); return; }
  if (verdict.state === "problem") problems.push(verdict.reason);

  if (verdict.state === "deployed") {
    const home = await fetchPage(`${SITE}/`);
    if (home.error) problems.push(`Home page: ${home.error}`);
    const sitemap = await fetchPage(`${SITE}/sitemap.xml`);
    for (const f of commit.files || []) {
      if (f.status !== "added") continue;
      const raw = await fetch(`https://raw.githubusercontent.com/${REPO}/${sha}/${f.filename}`).then((r) => (r.ok ? r.text() : ""));
      const path = publicPathFor(f.filename, raw);
      if (!path) continue;
      const page = await fetchPage(`${SITE}${path}`);
      if (page.error) { problems.push(`${path}: not publicly reachable (${page.error})`); continue; }
      problems.push(...pageProblems(path, page.html));
      if (sitemap.html && !sitemap.html.includes(`${SITE}${path}`)) problems.push(`${path}: missing from sitemap.xml`);
    }
  }

  const title = `Deployment check ${problems.length ? "failed" : "passed"} for ${sha.slice(0, 7)}`;
  const marker = `deployment-check:${sha.slice(0, 7)}`;
  const open = (await gh("/issues?state=open&labels=deployment-alert&per_page=100")) || [];
  const existing = open.find((i) => (i.body || "").includes(marker));
  if (problems.length) {
    const body = `<!-- ${marker} -->\nThe commit \`${sha.slice(0, 7)}\` ("${commit.commit.message.split("\n")[0]}") is not fully live on ${SITE}.\n\n${problems.map((p) => `- ${p}`).join("\n")}\n\n**What to do:** open the Vercel deployments page for lion-rms-website and redeploy the commit, or use Instant Rollback if a bad page is live. Run: ${process.env.RUN_URL || ""}`;
    if (existing) await gh(`/issues/${existing.number}`, { method: "PATCH", body: JSON.stringify({ body }) });
    else await gh("/issues", { method: "POST", body: JSON.stringify({ title: `Deployment problem: ${sha.slice(0, 7)} is not fully live`, body, labels: ["deployment-alert"] }) });
    console.log(title); problems.forEach((p) => console.log(` - ${p}`));
    process.exitCode = 1;
  } else {
    if (existing) {
      await gh(`/issues/${existing.number}/comments`, { method: "POST", body: JSON.stringify({ body: "Recovered: the deployment is now live and verified." }) });
      await gh(`/issues/${existing.number}`, { method: "PATCH", body: JSON.stringify({ state: "closed" }) });
    }
    console.log(title);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch((e) => { console.error(e); process.exit(1); });
