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

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const outDir = path.join(repoRoot, ".next/server/app");
const videosDir = path.join(repoRoot, "public/videos");

const read = (p) => fs.readFileSync(p, "utf8");
const pageHtml = (slug) => read(path.join(outDir, "services", `${slug}.html`));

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
  test("no other service page contains a <video> element or VideoObject", () => {
    const dir = path.join(outDir, "services");
    const others = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".html") && f !== "fire-safety.html");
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

describe("explainer video: sitemap", () => {
  test("lists the video on the service page entry only", () => {
    const src = read(path.join(repoRoot, "app/sitemap.ts"));
    assert.match(src, /videos:/);
    // The built sitemap is served dynamically; assert on the route manifest
    // output when present, otherwise on the source wiring.
    const built = path.join(outDir, "sitemap.xml.body");
    if (fs.existsSync(built)) {
      const xml = read(built);
      assert.equal((xml.match(/<video:video>/g) ?? []).length, 1);
      assert.match(xml, /<video:content_loc>https:\/\/www\.lionrms\.uk\/videos\/fra-what-happens-v1-720p\.mp4/);
      assert.match(xml, /<video:duration>53<\/video:duration>/);
    }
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
