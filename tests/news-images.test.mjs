// News featured images and the related-services block.
//
// What this protects:
// - the image library is closed and every file in it exists;
// - an illustration is always labelled as one, and a photograph must carry a credit;
// - an article's image must be registered and have alt text, or the build fails;
// - the shared template renders the image, the label, the caption and the
//   services block, so future automated articles inherit all of it.

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

describe("News image library", () => {
  test("every registered image and every responsive variant exists on disk", async () => {
    const { NEWS_IMAGES } = await import("../lib/news-images");
    assert.ok(NEWS_IMAGES.length >= 5);
    for (const img of NEWS_IMAGES) {
      assert.ok(fs.existsSync(path.join(root, "public", img.src)), `${img.src} is missing`);
      assert.ok(img.variants.length >= 2, `${img.src}: needs a responsive set`);
      const widths = img.variants.map((v) => v.width);
      assert.deepEqual(widths, [...widths].sort((a, b) => a - b), `${img.src}: variants not ascending`);
      for (const v of img.variants) {
        const file = path.join(root, "public", v.src);
        assert.ok(fs.existsSync(file), `${v.src} is missing`);
        assert.ok(fs.statSync(file).size < 150_000, `${v.src} is over 150 KB`);
      }
    }
  });

  test("an illustration is never presented as a photograph, and a photograph must be credited", async () => {
    const { NEWS_IMAGES, ILLUSTRATION_CAPTION } = await import("../lib/news-images");
    assert.match(ILLUSTRATION_CAPTION, /not a photograph/i);
    assert.match(ILLUSTRATION_CAPTION, /does not show the incident/i);
    for (const img of NEWS_IMAGES) {
      if (img.kind === "photograph") assert.ok(img.credit && img.credit.length > 3, `${img.src}: photograph without a credit`);
    }
  });

  test("every published news item with an image uses a registered one and has alt text", async () => {
    const { news } = await import("../.velite");
    const { getNewsImage } = await import("../lib/news-images");
    for (const item of news.filter((i) => i.featuredImageSrc)) {
      assert.ok(getNewsImage(item.featuredImageSrc), `${item.slug}: image not in the library`);
      assert.ok((item.featuredImageAlt ?? "").trim().length >= 20, `${item.slug}: alt text too short to describe the image`);
    }
  });

  test("the Leeson article carries a library image and its structured data names it", async () => {
    const { news } = await import("../.velite");
    const item = news.find((i) => i.slug === "leeson-polyurethanes-xylene-fire-prosecution-december-2026");
    assert.ok(item?.featuredImageSrc);
    const { buildNewsArticleSchema } = await import("../lib/content-jsonld");
    const json = buildNewsArticleSchema({
      headline: "x", description: "y", path: "/news/x", authorId: "lion-rms-news-desk", image: item.featuredImageSrc,
    });
    assert.match(json.image, /^https:\/\/www\.lionrms\.uk\/images\/news\/.+\.jpg$/);
  });
});

describe("Shared news template", () => {
  const page = () => read("app/news/[slug]/page.tsx");

  test("the template renders the image, the services block and the general-information notice", () => {
    const s = page();
    assert.match(s, /<NewsFeaturedImage/);
    assert.match(s, /<NewsServices/);
    assert.match(s, /industry news, regulatory\s+developments and enforcement cases/);
    assert.match(s, /data-automated-disclosure/);
    assert.match(s, /Read the primary source/);
  });

  test("the image only renders with alt text, and fatalities-type reports get the quiet services block", () => {
    const s = page();
    assert.match(s, /featured && item\.featuredImageAlt/);
    assert.match(s, /\["prosecution", "enforcement", "product-recall"\]/);
  });

  test("the featured image is labelled, sized and prioritised", () => {
    const s = read("components/NewsFeaturedImage.tsx");
    assert.match(s, /Illustration/);
    assert.match(s, /ILLUSTRATION_CAPTION/);
    assert.match(s, /width=\{image\.width\}/);
    assert.match(s, /height=\{image\.height\}/);
    assert.match(s, /srcSet=/);
    assert.match(s, /fetchPriority="high"/);
  });

  test("the services block offers a consultation without urgency language", () => {
    // Comments explain the restraint and may quote the phrases; only the rendered code counts.
    const s = read("components/NewsServices.tsx").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    assert.match(s, /Request a Consultation/);
    assert.match(s, /reserved/);
    for (const banned of [/act now/i, /don't delay/i, /limited time/i, /free quote/i, /call now/i]) {
      assert.doesNotMatch(s, banned);
    }
  });
});
