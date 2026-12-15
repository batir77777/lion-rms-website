/*
 * Conversion panel on free template pages. Reads built HTML (like the other
 * suites), so `npm run build` must have run.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const slugs = readdirSync(join(root, "content/downloads"))
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => f.replace(/\.mdx$/, ""));

const built = (route) => join(root, ".next/server/app", `${route.replace(/^\//, "") || "index"}.html`);
const html = (route) => readFileSync(built(route), "utf8");

test("every download page carries the next-steps panel", () => {
  assert.ok(slugs.length >= 7);
  for (const slug of slugs) {
    const h = html(`/downloads/${slug}`);
    assert.match(h, /id="next-steps-heading"/, `${slug}: panel missing`);
  }
});

test("panel links resolve to built routes and the enquiry link is tracked", () => {
  for (const slug of slugs) {
    const h = html(`/downloads/${slug}`);
    const panel = h.slice(h.indexOf('aria-labelledby="next-steps-heading"'));
    const end = panel.indexOf("</section>");
    const block = panel.slice(0, end);
    const hrefs = [...block.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
    assert.ok(hrefs.length >= 3, `${slug}: expected steps plus an enquiry link`);
    for (const href of hrefs) {
      assert.ok(href.startsWith("/"), `${slug}: non-internal link ${href}`);
      const [path] = href.split(/[?#]/);
      assert.ok(existsSync(built(path)), `${slug}: ${href} is not a built route`);
    }
    const enquiry = hrefs.find((u) => u.startsWith("/contact"));
    assert.match(enquiry, new RegExp(`utm_campaign=${slug}$`));
    assert.match(enquiry, /utm_source=download&utm_medium=resource/);
  }
});

test("panel copy makes no price, accreditation or turnaround claim", () => {
  for (const slug of slugs) {
    const h = html(`/downloads/${slug}`);
    const block = h.slice(h.indexOf('aria-labelledby="next-steps-heading"'));
    const text = block.slice(0, block.indexOf("</section>")).replace(/<[^>]+>/g, " ");
    assert.doesNotMatch(text, /£|\bBAFE\b|\bNAFRAR\b|same[- ]day|within \d+|accredited|UKAS|insured|guarantee/i, slug);
  }
});

// The dedicated Legionella page is held until insurance cover is confirmed, so
// the menu and footer link only to IOSH Managing Safely for now. The publish
// follow-up restores the Legionella assertions.
test("IOSH Managing Safely is in the service menu and footer", () => {
  const home = html("/");
  assert.match(home, /href="\/training\/iosh-managing-safely"/);
  const footerStart = home.lastIndexOf("<footer");
  const footer = home.slice(footerStart);
  assert.doesNotMatch(home, /href="\/services\/legionella-risk-assessment"/);
  assert.match(footer, /href="\/training\/iosh-managing-safely"/, "footer lacks IOSH");
});
