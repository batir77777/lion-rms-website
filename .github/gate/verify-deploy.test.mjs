import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluateDeployments, publicPathFor, pageProblems } from "./verify-deploy.mjs";

test("a successful production deployment is deployed", () => {
  assert.equal(evaluateDeployments({ deployments: [{ state: "success" }], ageMinutes: 3 }).state, "deployed");
});
test("a missing deployment is waited for, then reported", () => {
  assert.equal(evaluateDeployments({ deployments: [], ageMinutes: 5 }).state, "waiting");
  const late = evaluateDeployments({ deployments: [], ageMinutes: 36 });
  assert.equal(late.state, "problem");
  assert.match(late.reason, /No production deployment/);
});
test("a failed or stuck deployment is a problem", () => {
  assert.equal(evaluateDeployments({ deployments: [{ state: "failure" }], ageMinutes: 2 }).state, "problem");
  assert.equal(evaluateDeployments({ deployments: [{ state: "in_progress" }], ageMinutes: 30 }).state, "problem");
});
test("only news and guide files map to public pages", () => {
  assert.equal(publicPathFor("content/news/x.mdx", 'slug: "x-2026"\n'), "/news/x-2026");
  assert.equal(publicPathFor("content/guides/g.mdx", "slug: g\n"), "/guides/g");
  assert.equal(publicPathFor("lib/news.ts", 'slug: "x"'), null);
});
test("a published page must carry canonical, title and structured data", () => {
  const ok = '<title>A proper page title</title><link rel="canonical" href="https://www.lionrms.uk/news/a"/><script type="application/ld+json">{}</script>';
  assert.deepEqual(pageProblems("/news/a", ok), []);
  assert.equal(pageProblems("/news/a", "<html></html>").length, 3);
});
