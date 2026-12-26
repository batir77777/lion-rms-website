// Guards for the "What happens during a Fire Risk Assessment?" explainer.
//
// The video is opt-in per service category (`video` on the ServiceCategory in
// lib/site.ts). These tests read the BUILT output (.next/server/app and
// public/) so they prove what visitors and crawlers receive, not what the
// source intends. Run `npm run build` first, exactly as for the other
// built-output suites.

import { test, describe, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { KNOWLEDGE_SECTIONS as NAV_SECTIONS } from "@/components/KnowledgeCentreNav";
import { KNOWLEDGE_SECTION_META, VIDEO_GUIDES_PATH, sectionLabelForPath } from "@/lib/knowledge-sections";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const outDir = path.join(repoRoot, ".next/server/app");
const videosDir = path.join(repoRoot, "public/videos");

const read = (p) => fs.readFileSync(p, "utf8");
const pageHtml = (slug) => read(path.join(outDir, "services", `${slug}.html`));
const htmlAt = (route) => read(path.join(outDir, `${route}.html`));

const jsonLdBlocks = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(
    (m) =>
      JSON.parse(
        m[1]
          .replace(/\\u003c/gi, "<")
          .replace(/\\u003e/gi, ">")
          .replace(/\\u0026/gi, "&"),
      ),
  );

describe("explainer video: assets", () => {
  const expected = [
    "fra-what-happens-v1-720p.mp4",
    "fra-what-happens-v1.en-GB.vtt",
    "fra-what-happens-v1.en-GB.srt",
    "fra-what-happens-v1-poster-960.webp",
    "fra-what-happens-v1-thumbnail.jpg",
    "fra-what-happens-v1-og-1200x630.jpg",
  ];

  for (const f of expected) {
    test(`${f} exists and is not empty`, () => {
      const s = fs.statSync(path.join(videosDir, f));
      assert.ok(s.size > 1000, `${f} is suspiciously small`);
    });
  }

  test("the web MP4 is within the 6-8 MB budget agreed for the pilot", () => {
    const mb = fs.statSync(path.join(videosDir, "fra-what-happens-v1-720p.mp4")).size / 1e6;
    assert.ok(mb >= 6 && mb <= 8, `MP4 is ${mb.toFixed(2)} MB`);
  });

  test("the WebVTT file is a valid caption file with timed cues", () => {
    const vtt = read(path.join(videosDir, "fra-what-happens-v1.en-GB.vtt"));
    assert.match(vtt, /^WEBVTT/);
    assert.ok((vtt.match(/-->/g) ?? []).length >= 8, "expected at least 8 cues");
  });
});

describe("explainer video: Fire Risk Assessments service page", () => {
  let html;
  before(() => {
    html = pageHtml("fire-safety");
  });

  test("renders a video that does not autoplay and defers loading", () => {
    const video = html.match(/<video\b[^>]*>/);
    assert.ok(video, "no <video> element");
    assert.match(video[0], /preload="none"/);
    assert.doesNotMatch(video[0], /autoplay/i);
    assert.doesNotMatch(video[0], /\sloop\b/i);
    assert.match(video[0], /poster="/);
    assert.match(video[0], /playsinline/i);
  });

  test("offers an English (UK) caption track", () => {
    assert.match(html, /<track[^>]+kind="captions"[^>]+srcLang="en-GB"/i);
    assert.match(html, /fra-what-happens-v1\.en-GB\.vtt/);
  });

  test("keeps the transcript in the HTML, inside a collapsible <details>", () => {
    assert.match(html, /<details[^>]*>[\s\S]*Read the transcript[\s\S]*<\/details>/);
    assert.match(html, /A fire risk assessment reviews/);
  });

  test("keeps the AI-generated disclosure visible", () => {
    assert.match(html, /Illustrative AI-generated footage and AI-generated narration/);
  });

  test("includes the knowledge check and its no-JavaScript fallback", () => {
    assert.match(html, /Test your understanding/);
    assert.match(html, /<noscript>/);
  });

  test("offers quotation and enquiry routes", () => {
    assert.match(html, /href="\/contact\?service=fire-risk-assessment"/);
    assert.match(html, /href="\/contact"/);
    assert.match(html, /href="tel:\+447766317818"/);
  });

  test("emits exactly one VideoObject with the fields Google needs", () => {
    const videos = jsonLdBlocks(html).filter((b) => b["@type"] === "VideoObject");
    assert.equal(videos.length, 1);
    const v = videos[0];
    assert.equal(v["@context"], "https://schema.org");
    assert.ok(v.name && v.description);
    assert.equal(v.duration, "PT53S");
    assert.match(v.uploadDate, /^\d{4}-\d{2}-\d{2}/);
    assert.match(v.contentUrl, /^https:\/\/www\.lionrms\.uk\/videos\/.+\.mp4$/);
    assert.ok(Array.isArray(v.thumbnailUrl) && v.thumbnailUrl.every((u) => u.startsWith("https://")));
    assert.equal(v.inLanguage, "en-GB");
    assert.ok(v.transcript && v.transcript.length > 100);
  });

  test("does not touch the existing structured data on the page", () => {
    const types = jsonLdBlocks(html).map((b) => b["@type"]);
    for (const t of ["ProfessionalService", "Service", "BreadcrumbList"]) {
      assert.ok(types.includes(t), `${t} missing`);
    }
  });
});

describe("explainer video: scope", () => {
  test("only the service pages that name a video contain a <video> element or VideoObject", () => {
    // The Fire Risk Assessments page carries the first video. The five further videos sit on the fire engineering,
    // health and safety, construction and Legionella service pages (the IOSH course page is under /training).
    // Every other service page is unchanged. tests/video-library-six.test.mjs covers the five further videos.
    const withVideo = new Set([
      "fire-safety.html",
      "fire-engineering.html",
      "health-safety.html",
      "construction-health-safety.html",
      "legionella-risk-assessment.html",
    ]);
    const dir = path.join(outDir, "services");
    const others = fs.readdirSync(dir).filter((f) => f.endsWith(".html") && !withVideo.has(f));
    assert.ok(others.length > 0);
    for (const f of others) {
      const html = read(path.join(dir, f));
      assert.doesNotMatch(html, /<video\b/, `${f} contains <video>`);
      assert.doesNotMatch(html, /"@type":"VideoObject"/, `${f} contains VideoObject`);
    }
  });

  test("the homepage is unaffected", () => {
    const html = read(path.join(outDir, "index.html"));
    assert.doesNotMatch(html, /<video\b/);
  });
});

describe("video guides: sitemap", () => {
  test("the video is listed once, on its own page, with the index page alongside", () => {
    const xml = read(path.join(outDir, "sitemap.xml.body"));
    // Seven video guides, one <video:video> each on its own page. This test is about the first.
    assert.equal((xml.match(/<video:video>/g) ?? []).length, 7);
    const entry = xml.match(/<url>(?:(?!<\/url>)[\s\S])*?<loc>https:\/\/www\.lionrms\.uk\/knowledge\/videos\/what-happens-during-a-fire-risk-assessment<\/loc>[\s\S]*?<\/url>/);
    assert.ok(entry, "no <url> block holds the video");
    assert.match(entry[0], /<loc>https:\/\/www\.lionrms\.uk\/knowledge\/videos\/what-happens-during-a-fire-risk-assessment<\/loc>/);
    assert.match(entry[0], /<video:content_loc>https:\/\/www\.lionrms\.uk\/videos\/fra-what-happens-v1-720p\.mp4/);
    assert.match(entry[0], /<video:duration>53<\/video:duration>/);
    assert.match(xml, /<loc>https:\/\/www\.lionrms\.uk\/knowledge\/videos<\/loc>/);
  });
});

describe("platform video: search data", () => {
  test("the platform page emits one VideoObject; the sitemap entry is on the watch page only", async () => {
    const { PLATFORM_EXPLAINER: v } = await import("../lib/videos.ts");
    const videos = jsonLdBlocks(read(path.join(outDir, "compliance-platform.html"))).filter((b) => b["@type"] === "VideoObject");
    assert.equal(videos.length, 1);
    assert.equal(videos[0].contentUrl, `https://www.lionrms.uk${v.mp4}`);
    assert.equal(videos[0].uploadDate, v.uploadDate);
    assert.equal(videos[0].duration, `PT${v.durationSeconds}S`);
    const xml = read(path.join(outDir, "sitemap.xml.body"));
    const entry = xml.match(/<url>\s*<loc>https:\/\/www\.lionrms\.uk\/compliance-platform<\/loc>[\s\S]*?<\/url>/);
    assert.ok(entry, "the platform page is not in the sitemap");
    assert.ok(!entry[0].includes("<video:video>"), "the video is listed on the platform page as well as its watch page");
    assert.equal(xml.split(`<video:content_loc>https://www.lionrms.uk${v.mp4}</video:content_loc>`).length - 1, 1);
    assert.ok(!xml.includes("platform-intro-v1"), "the replaced video is still in the sitemap");
  });
});

describe("explainer video: delivery headers", () => {
  test("/videos/* is cached immutably and no existing security header was removed", () => {
    const cfg = read(path.join(repoRoot, "next.config.mjs"));
    assert.match(cfg, /\/videos\/:path\*/);
    assert.match(cfg, /max-age=31536000, immutable/);
    for (const h of ["Strict-Transport-Security", "X-Content-Type-Options", "Content-Security-Policy"]) {
      assert.ok(cfg.includes(h), `${h} missing from next.config.mjs`);
    }
  });
});

describe("video guides: the video's own page in the Knowledge Centre", () => {
  const watch = () => read(path.join(outDir, "knowledge/videos/what-happens-during-a-fire-risk-assessment.html"));
  const index = () => read(path.join(outDir, "knowledge/videos.html"));

  test("has a unique title, a canonical URL to itself and one h1", () => {
    const html = watch();
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    assert.match(title, /What happens during a fire risk assessment\?/);
    assert.notEqual(title, pageTitleOf(pageHtml("fire-safety")));
    assert.match(
      html,
      /<link rel="canonical" href="https:\/\/www\.lionrms\.uk\/knowledge\/videos\/what-happens-during-a-fire-risk-assessment"/
    );
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  });

  test("shows the same player, transcript, disclosure and quiz as the service page", () => {
    const html = watch();
    const video = html.match(/<video\b[^>]*>/);
    assert.ok(video, "no <video>");
    assert.match(video[0], /preload="none"/);
    assert.doesNotMatch(video[0], /autoplay/i);
    assert.match(html, /<track[^>]+kind="captions"[^>]+srcLang="en-GB"/i);
    assert.match(html, /Read the transcript/);
    assert.match(html, /A fire risk assessment reviews/);
    assert.match(html, /Illustrative AI-generated footage and AI-generated narration/);
    assert.match(html, /Test your understanding/);
    assert.equal((html.match(/<fieldset\b/g) ?? []).length, 3);
  });

  test("emits one VideoObject and a four-level breadcrumb", () => {
    const blocks = jsonLdBlocks(watch());
    const videos = blocks.filter((b) => b["@type"] === "VideoObject");
    assert.equal(videos.length, 1);
    assert.equal(videos[0].duration, "PT53S");
    assert.match(videos[0].contentUrl, /^https:\/\/www\.lionrms\.uk\/videos\/.+\.mp4$/);
    const crumbs = blocks.find((b) => b["@type"] === "BreadcrumbList");
    assert.deepEqual(
      crumbs.itemListElement.map((i) => i.name),
      ["Home", "Knowledge Centre", "Video guides", "What happens during a Fire Risk Assessment?"]
    );
  });

  test("links to the service, guide, legislation and glossary, and every link resolves to a built page", () => {
    const html = watch();
    const hrefs = [...html.matchAll(/href="(\/(?:services|guides|legislation|glossary)\/[a-z0-9-]+)"/g)].map((m) => m[1]);
    for (const needed of ["/services/fire-safety", "/guides/", "/legislation/", "/glossary/"]) {
      assert.ok(hrefs.some((h) => h.startsWith(needed)), `no link to ${needed}`);
    }
    for (const h of new Set(hrefs)) {
      assert.ok(fs.existsSync(path.join(outDir, `${h.slice(1)}.html`)), `${h} is not a built page`);
    }
  });

  test("offers the quotation and enquiry routes", () => {
    const html = watch();
    assert.match(html, /href="\/contact\?service=fire-risk-assessment"/);
    assert.match(html, /href="\/contact"/);
  });

  test("the index lists the video and links to it", () => {
    const html = index();
    assert.match(html, /href="\/knowledge\/videos\/what-happens-during-a-fire-risk-assessment"/);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  });

  test("the service page links to the video's own page, and the hub links to every video guide", () => {
    const target = 'href="/knowledge/videos/what-happens-during-a-fire-risk-assessment"';
    assert.ok(pageHtml("fire-safety").includes(target), "service page does not link to it");
    // The hub panel lists all six (tests/video-registry.test.mjs checks each link once).
    assert.ok(index().includes(target), "the video index does not link to it");
    const hub = read(path.join(outDir, "knowledge.html"));
    assert.ok(hub.includes('href="/knowledge/videos"'), "the hub does not link to the video index");
    assert.ok(hub.includes(target), "the hub does not link to the FRA video");
  });

  test("the six content sections are unchanged; video guides join the nav, footer and search as a seventh destination", () => {
    const script = read(path.join(repoRoot, "scripts/build-search-index.mjs"));
    assert.match(script, /const KNOWLEDGE_SECTIONS = \["guides", "glossary", "standards", "legislation", "news", "downloads"\]/);
    assert.equal(KNOWLEDGE_SECTION_META.length, 6, "video guides must not become a seventh content section");
    // Section navigation: one extra short pill, after the existing entries.
    const labels = NAV_SECTIONS.map((n) => n.label);
    assert.deepEqual(labels, ["Overview", "Guides", "Glossary", "Standards", "Legislation", "News", "Downloads", "Videos"]);
    assert.equal(NAV_SECTIONS.at(-1).href, VIDEO_GUIDES_PATH);
    for (const route of ["knowledge", "guides", "glossary", "knowledge/videos", "knowledge/videos/what-happens-during-a-fire-risk-assessment"]) {
      assert.ok(htmlAt(route).includes(`href="${VIDEO_GUIDES_PATH}"`), `${route} lacks the Videos link in the section nav`);
    }
    // Footer: the nested Knowledge Centre list is built from the same array.
    const home = read(path.join(outDir, "index.html"));
    const footer = home.slice(home.indexOf("<footer"));
    assert.ok(footer.includes(`href="${VIDEO_GUIDES_PATH}"`), "the footer does not link to the video guides");
    // The nav marks the video pages as the current section.
    const watch = htmlAt("knowledge/videos/what-happens-during-a-fire-risk-assessment");
    assert.match(watch, new RegExp(`href="${VIDEO_GUIDES_PATH}"[^>]*aria-current="page"|aria-current="page"[^>]*href="${VIDEO_GUIDES_PATH}"`));
  });

  test("search: the watch page is indexed and labelled; the hub and the video index are not", () => {
    assert.equal(sectionLabelForPath("/knowledge/videos/what-happens-during-a-fire-risk-assessment/"), "Video guides");
    assert.equal(sectionLabelForPath("/knowledge"), undefined);
    assert.equal(sectionLabelForPath("/guides/x"), "Guides");
  });
});

function pageTitleOf(html) {
  return html.match(/<title>([^<]+)<\/title>/)[1];
}
