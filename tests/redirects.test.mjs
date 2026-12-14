// Redirect-map tests (Phase 5A, PR 3).
//
// These assert the declarative contract in next.config.mjs: that every legacy
// Insights URL has exactly one permanent rule, that its destination is a real
// published guide, and that no rule's destination is itself another rule's
// source — which is what a redirect chain looks like before it reaches a
// browser.
//
// The complementary check — that a live server actually answers 308 with the
// expected Location, and that the destination answers 200 — is a
// preview-deployment verification step rather than a unit test, because it
// needs a running server. Both are required before merge; this file is the
// half that can run in CI without one.
//
// These rules are permanent. 308 responses are cached indefinitely by
// browsers, so a rule removed from this file is not undone for anyone who has
// already followed it. The migration is fix-forward only after merge.

import { test, describe, before } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

before(() => {
  execFileSync("npx", ["velite", "build", "--strict", "--clean", "--silent"], {
    cwd: repoRoot,
    stdio: "pipe",
  });
});

const LEGACY_SLUGS = [
  "fire-risk-assessments-explained",
  "pas-79-methodology-explained",
  "fire-door-inspections-explained",
  "fire-safety-responsibilities-responsible-person",
  "commercial-fire-safety-compliance",
  "block-management-fire-safety-guidance",
  "pas-9970-bsi-consultation-fire-safety-construction",
];

async function loadRedirects() {
  const { default: config } = await import("../next.config.mjs");
  return config.redirects();
}

describe("Insights to Guides redirect map", () => {
  test("the index and all seven articles have permanent rules", async () => {
    const rules = await loadRedirects();
    const bySource = new Map(rules.map((r) => [r.source, r]));

    const index = bySource.get("/insights");
    assert.ok(index, "/insights has no redirect rule");
    assert.equal(index.destination, "/guides");
    assert.equal(index.permanent, true);

    for (const slug of LEGACY_SLUGS) {
      const rule = bySource.get(`/insights/${slug}`);
      assert.ok(rule, `/insights/${slug} has no redirect rule`);
      assert.equal(rule.destination, `/guides/${slug}`);
      assert.equal(rule.permanent, true);
    }
  });

  test("permanent rules mean 308, which is what the live check must assert", async () => {
    const rules = await loadRedirects();
    for (const rule of rules.filter((r) => r.source.startsWith("/insights"))) {
      // Next.js emits 308 for permanent: true. Google treats 308 and 301 as
      // equivalent for consolidation; the distinction matters only when
      // asserting the status code on a live response.
      assert.equal(rule.permanent, true, `${rule.source} is not permanent`);
    }
  });

  test("every rule is enumerated, never a wildcard", async () => {
    const rules = await loadRedirects();
    for (const rule of rules.filter((r) => r.source.startsWith("/insights"))) {
      assert.equal(
        /[:*]/.test(rule.source),
        false,
        `${rule.source} uses a pattern; a wildcard would redirect paths that should 404`
      );
    }
  });

  test("no rule's destination is another rule's source, so there are no chains", async () => {
    const rules = await loadRedirects();
    const sources = new Set(rules.map((r) => r.source));
    for (const rule of rules) {
      assert.equal(
        sources.has(rule.destination),
        false,
        `chain: ${rule.source} -> ${rule.destination}, which itself redirects`
      );
    }
  });

  test("no rule redirects a path to itself", async () => {
    const rules = await loadRedirects();
    for (const rule of rules) {
      assert.notEqual(rule.source, rule.destination, `loop on ${rule.source}`);
    }
  });

  test("every destination is a guide that actually exists", async () => {
    const rules = await loadRedirects();
    const { getGuide } = await import("../lib/guides");
    for (const rule of rules.filter((r) => r.source.startsWith("/insights/"))) {
      const slug = rule.destination.replace("/guides/", "");
      assert.ok(getGuide(slug), `${rule.destination} does not resolve to a published guide`);
    }
  });

  test("the pre-existing redirects are untouched", async () => {
    const rules = await loadRedirects();
    const bySource = new Map(rules.map((r) => [r.source, r]));
    assert.equal(bySource.get("/ai-automation").destination, "https://www.liondigital.solutions");
    assert.equal(bySource.get("/areas").destination, "/sectors");
  });

  // Retired and inverted in Phase 5A PR 8A.
  //
  // This assertion used to require that /resources/fire-safety-checklist had
  // NOT been redirected, on the stated condition that it "must keep working
  // until the Downloads vertical exists". PR 8A is the PR in which that vertical
  // exists, so the condition is met and the guard becomes its own opposite:
  // the redirect must now be present, permanent, and a single hop.
  test("the Downloads redirect has shipped, permanently and in one hop", async () => {
    const rules = await loadRedirects();
    const rule = rules.find((r) => r.source === "/resources/fire-safety-checklist");
    assert.ok(rule, "the checklist migration must carry a redirect");
    assert.equal(rule.destination, "/downloads/fire-safety-checklist");
    assert.equal(rule.permanent, true);

    // One hop: the destination must not itself be the source of another rule.
    const sources = new Set(rules.map((r) => r.source));
    assert.equal(
      sources.has(rule.destination),
      false,
      "the destination is also a redirect source, which is a chain"
    );
  });

  test("no redirect anywhere in the map forms a chain", async () => {
    const rules = await loadRedirects();
    const sources = new Set(rules.map((r) => r.source));
    for (const rule of rules) {
      if (rule.destination.startsWith("http")) continue;
      assert.equal(
        sources.has(rule.destination),
        false,
        `${rule.source} -> ${rule.destination} -> ... is a chain`
      );
    }
  });
});

// Repositioning PR1: the SEO migration decision ("Option C" — see
// lion-rms-final-implementation-plan.md) is that Fire Risk Assessments stays
// at /services/fire-safety permanently. No URL move happens in PR1, so no
// redirect may exist for this path. This guard exists so a future PR cannot
// introduce one by accident before Search Console query/page data and
// external backlink data have been reviewed and a separate decision made.
//
// Repositioning PR3 confirms the same thing from the other direction: Fire
// Safety Consultancy moves OUT of this page to its own route, but FRA's own
// URL still does not move, and still carries no redirect. The anchor it
// leaves behind (#fire-safety-consultancy) becomes a pointer block, not a
// redirect — see ServicePointer in lib/site.ts.
describe("/services/fire-safety carries no redirect (SEO migration Option C)", () => {
  test("no rule's source is /services/fire-safety", async () => {
    const rules = await loadRedirects();
    const rule = rules.find((r) => r.source === "/services/fire-safety");
    assert.equal(rule, undefined, "a redirect now exists for /services/fire-safety — this must not happen until the URL-move decision is made separately");
  });

  test("no wildcard or pattern rule covers /services/fire-safety", async () => {
    const rules = await loadRedirects();
    for (const rule of rules) {
      if (!/[:*]/.test(rule.source)) continue;
      // Convert the small set of Next.js path-to-regexp tokens actually used
      // in this config (":slug", "*") into a regex and check it doesn't
      // happen to also match the fire-safety path.
      const pattern = new RegExp(
        "^" +
          rule.source
            .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
            .replace(/:[A-Za-z0-9_]+\*/g, ".*")
            .replace(/:[A-Za-z0-9_]+/g, "[^/]+")
            .replace(/\*/g, ".*") +
          "$"
      );
      assert.equal(
        pattern.test("/services/fire-safety"),
        false,
        `pattern rule ${rule.source} unexpectedly matches /services/fire-safety`
      );
    }
  });

  test("/services/fire-safety remains canonical and indexable, not a redirect target either", async () => {
    // Belt and braces: it must not appear as anyone's redirect destination.
    // A page that is only ever reached via a 3xx is a weaker signal than one
    // that is a direct link target — and this page is meant to keep its
    // existing direct inbound links exactly as they are.
    const rules = await loadRedirects();
    const asDestination = rules.find((r) => r.destination === "/services/fire-safety");
    assert.equal(asDestination, undefined, "/services/fire-safety should not be any rule's destination either");
  });
});

describe("Legacy service URL", () => {
  test("/services/digital-compliance redirects permanently, in one hop, to a real service", async () => {
    const rules = await loadRedirects();
    const rule = rules.find((r) => r.source === "/services/digital-compliance");
    assert.ok(rule, "the legacy digital-compliance URL needs a rule");
    assert.equal(rule.destination, "/services/compliance-support");
    assert.equal(rule.permanent, true);
    const { SERVICE_CATEGORIES } = await import("../lib/site");
    assert.ok(
      SERVICE_CATEGORIES.some((c) => c.slug === "compliance-support"),
      "the destination must be a published service"
    );
    assert.equal(
      rules.some((r) => r.source === rule.destination),
      false,
      "the destination must not itself redirect"
    );
  });

  test("no rule sends a place page or anything else to the homepage", async () => {
    const rules = await loadRedirects();
    for (const rule of rules) {
      assert.notEqual(rule.destination, "/", `${rule.source} redirects to the homepage`);
    }
  });

  test("the /areas/<place> URLs are not redirected by a pattern", async () => {
    const rules = await loadRedirects();
    for (const rule of rules.filter((r) => r.source.startsWith("/areas"))) {
      assert.equal(/[:*]/.test(rule.source), false, `${rule.source} would redirect place pages to an unrelated page`);
    }
  });
});
