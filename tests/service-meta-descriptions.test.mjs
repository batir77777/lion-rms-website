// Every service page has its own meta description of a length search results can show.
//
// Until 14 Dec 2026 six services fell back to their page introduction, which made
// their meta descriptions 200 to 600 characters long and cut off in results. This pins
// an explicit description of 70 to 165 characters for every service, so a new service
// cannot slip back to the fallback.

import { test, describe } from "node:test";
import assert from "node:assert/strict";

describe("Service meta descriptions", () => {
  test("every service sets its own, between 70 and 165 characters", async () => {
    const { SERVICE_CATEGORIES } = await import("../lib/site");
    for (const c of SERVICE_CATEGORIES) {
      assert.ok(c.metaDescription, `${c.slug} has no metaDescription and would fall back to its intro`);
      assert.ok(
        c.metaDescription.length >= 70 && c.metaDescription.length <= 165,
        `${c.slug} metaDescription is ${c.metaDescription.length} characters`
      );
    }
  });

  test("no description makes a claim the site does not support", async () => {
    const { SERVICE_CATEGORIES } = await import("../lib/site");
    for (const c of SERVICE_CATEGORIES) {
      assert.doesNotMatch(
        c.metaDescription,
        /same[- ]day|BAFE|NAFRAR|NEBOSH|guarantee|cheapest|best in/i,
        `${c.slug} metaDescription contains a claim we do not make`
      );
    }
  });

  test("descriptions are unique", async () => {
    const { SERVICE_CATEGORIES } = await import("../lib/site");
    const seen = new Set(SERVICE_CATEGORIES.map((c) => c.metaDescription));
    assert.equal(seen.size, SERVICE_CATEGORIES.length);
  });
});
