// Registry-wide guards for video guides.
//
// tests/explainer-video.test.mjs proves the first video in detail. This file
// proves the FRAMEWORK: it loops over every video registered in lib/videos.ts,
// so the five further service videos are checked the moment they are added,
// with no new test code. It reads the built output (.next/server/app,
// public/), so run `npm run build` first, as for the other built-output suites.
//
// What "ready to publish" means for a video is written down once, here.

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EXPLAINER_VIDEOS, videoGuides, videoGuidePath, videoService, latestVideoGuides, getVideoGuide } from "@/lib/videos";
import { SERVICE_CATEGORIES } from "@/lib/site";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const outDir = path.join(repoRoot, ".next/server/app");
const publicFile = (url) => path.join(repoRoot, "public", url.replace(/^\//, ""));
const read = (p) => fs.readFileSync(p, "utf8");
const BASE = "https://www.lionrms.uk";

const toSeconds = (h, m, s) => Number(h) * 3600 + Number(m) * 60 + Number(s);
const vttCues = (text) =>
  [...text.matchAll(/(\d{2}):(\d{2}):(\d{2}\.\d{3}) --> (\d{2}):(\d{2}):(\d{2}\.\d{3})[^\n]*\n([\s\S]*?)(?=\n\n|\n*$)/g)].map((m) => ({
    start: toSeconds(m[1], m[2], m[3]),
    end: toSeconds(m[4], m[5], m[6]),
    lines: m[7].trim().split("\n"),
  }));
const words = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

const entries = Object.entries(EXPLAINER_VIDEOS);

describe("video registry: the set as a whole", () => {
  test("at least one video is registered, and every key and id is unique", () => {
    assert.ok(entries.length >= 1);
    const ids = videoGuides().map((v) => v.id);
    assert.equal(new Set(ids).size, ids.length, "two videos share an id (it is the URL slug)");
    assert.equal(new Set(entries.map(([k]) => k)).size, entries.length);
  });

  test("titles, page titles, descriptions and files are unique across videos", () => {
    for (const field of ["title", "pageTitle", "pageDescription", "description", "mp4", "captions", "poster"]) {
      const values = videoGuides().map((v) => v[field]);
      assert.equal(new Set(values).size, values.length, `two videos share the same ${field}`);
    }
  });

  test("every registered video has exactly one service: a category that names it, or a servicePath on the video", () => {
    for (const [key, video] of entries) {
      const named = SERVICE_CATEGORIES.filter((c) => c.video === key);
      const bespoke = Boolean(video.servicePath || video.serviceTitle || video.serviceEnquiryHref);
      if (bespoke) {
        // A bespoke page (Legionella, the IOSH course) is not a SERVICE_CATEGORIES entry, so the video names it.
        assert.equal(named.length, 0, `"${key}" sets servicePath and is also named by a category: use one or the other`);
        assert.ok(video.servicePath && video.serviceTitle && video.serviceEnquiryHref, `"${key}" must set servicePath, serviceTitle and serviceEnquiryHref together`);
        assert.match(video.servicePath, /^\/[a-z0-9/-]+$/, `"${key}" servicePath must be a clean route`);
        assert.ok(
          fs.existsSync(path.join(outDir, `${video.servicePath.replace(/^\//, "")}.html`)),
          `"${key}" servicePath ${video.servicePath} is not a built route`
        );
      } else {
        assert.equal(named.length, 1, `registry key "${key}" must be named by exactly one service category`);
      }
      assert.ok(videoService(video), `${video.id} has no related service`);
      assert.equal(typeof videoService(video).enquiryHref, "string");
    }
    for (const cat of SERVICE_CATEGORIES) {
      if (cat.video) assert.ok(EXPLAINER_VIDEOS[cat.video], `${cat.slug} names an unregistered video "${cat.video}"`);
    }
  });

  test("a service page carries at most one video, and no two videos share a service", () => {
    const hrefs = videoGuides().map((v) => videoService(v).href);
    assert.equal(new Set(hrefs).size, hrefs.length, "two videos are embedded on the same service page");
  });

  test("lookup and ordering helpers agree with the registry", () => {
    for (const v of videoGuides()) assert.equal(getVideoGuide(v.id), v);
    assert.equal(getVideoGuide("not-a-video"), undefined);
    const newest = latestVideoGuides(videoGuides().length);
    assert.equal(newest.length, videoGuides().length);
    const dates = newest.map((v) => v.uploadDate);
    assert.deepEqual(dates, [...dates].sort().reverse(), "latestVideoGuides is not newest first");
    assert.equal(latestVideoGuides(3).length, Math.min(3, videoGuides().length));
  });

  test("the video sitemap has exactly one video entry per registered video, on its watch page", () => {
    const xml = read(path.join(outDir, "sitemap.xml.body"));
    assert.equal((xml.match(/<video:video>/g) ?? []).length, videoGuides().length);
    for (const v of videoGuides()) {
      assert.ok(xml.includes(`<loc>${BASE}${videoGuidePath(v)}</loc>`), `${v.id} watch page is not in the sitemap`);
      assert.ok(xml.includes(`<video:content_loc>${BASE}${v.mp4}</video:content_loc>`), `${v.id} content_loc missing`);
    }
    assert.ok(xml.includes(`<loc>${BASE}/knowledge/videos</loc>`), "the video index is not in the sitemap");
  });

  test("the index page lists every video once and each card links to its watch page", () => {
    const html = read(path.join(outDir, "knowledge/videos.html"));
    for (const v of videoGuides()) {
      const hits = html.split(`href="${videoGuidePath(v)}"`).length - 1;
      assert.equal(hits, 1, `${v.id}: expected one card link on the index, found ${hits}`);
    }
  });

  test("the hub panel links to the newest videos, at most three", () => {
    const html = read(path.join(outDir, "knowledge.html"));
    const shown = latestVideoGuides(3);
    for (const v of shown) assert.ok(html.includes(`href="${videoGuidePath(v)}"`), `${v.id} is missing from the hub`);
    const linked = videoGuides().filter((v) => html.includes(`href="${videoGuidePath(v)}"`));
    assert.equal(linked.length, shown.length, "the hub panel shows more or fewer than the newest three videos");
  });
});

for (const [key, video] of entries) {
  describe(`video registry: ${video.id}`, () => {
    test("metadata is complete and within search-result limits", () => {
      assert.match(video.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, "id must be a clean URL slug");
      assert.ok(video.title.length > 10 && video.lead.length > 10);
      assert.ok(video.pageTitle.length <= 70, `pageTitle is ${video.pageTitle.length} characters; keep it within 70`);
      assert.ok(
        video.pageDescription.length >= 70 && video.pageDescription.length <= 160,
        `pageDescription is ${video.pageDescription.length} characters; aim for 70 to 160`
      );
      assert.ok(video.durationSeconds > 0 && video.durationSeconds <= 180, "durationSeconds is not a short-video length");
      assert.match(video.uploadDate, /^\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:\d{2}))?$/, "uploadDate must be ISO 8601");
      assert.ok(!Number.isNaN(Date.parse(video.uploadDate)));
      assert.ok(video.aiDisclosure.length > 20, "the AI disclosure is required beside every video");
      assert.ok(video.onScreenText && video.visualDescription, "on-screen text and a visual description are required");
    });

    test("every file exists, is non-empty, and the MP4 is a sensible web size", () => {
      for (const field of ["mp4", "captions", "captionsSrt", "poster", "thumbnail", "ogImage"]) {
        const file = publicFile(video[field]);
        assert.ok(fs.existsSync(file), `${field} is missing: ${video[field]}`);
        assert.ok(fs.statSync(file).size > 200, `${field} is empty: ${video[field]}`);
        assert.match(video[field], /^\/videos\/[A-Za-z0-9._-]+$/, `${field} must live in /videos with a clean name`);
      }
      const mb = fs.statSync(publicFile(video.mp4)).size / 1024 / 1024;
      assert.ok(mb <= 12, `the MP4 is ${mb.toFixed(1)} MB; keep web versions to 12 MB or less`);
      assert.match(video.mp4, /-v\d+/, "files are versioned by name (-v1, -v2) so the immutable cache never goes stale");
    });

    test("WebVTT captions are valid, ordered, readable and inside the running time", () => {
      const text = read(publicFile(video.captions));
      assert.ok(text.startsWith("WEBVTT"), "captions must begin with WEBVTT");
      const cues = vttCues(text);
      assert.ok(cues.length >= 3, "too few caption cues");
      let previousEnd = 0;
      for (const cue of cues) {
        assert.ok(cue.end > cue.start, `a cue ends before it starts at ${cue.start}`);
        assert.ok(cue.start >= previousEnd - 0.001, `cues overlap at ${cue.start}`);
        assert.ok(cue.lines.length <= 2, `a cue has ${cue.lines.length} lines at ${cue.start}`);
        for (const line of cue.lines) assert.ok(line.length <= 42, `caption line over 42 characters at ${cue.start}: "${line}"`);
        const duration = cue.end - cue.start;
        const chars = cue.lines.join(" ").length;
        assert.ok(duration >= 0.8 || chars <= 12, `cue at ${cue.start} is on screen under 0.8 s`);
        assert.ok(chars / duration <= 25, `cue at ${cue.start} reads at ${(chars / duration).toFixed(1)} characters a second`);
        previousEnd = cue.end;
      }
      assert.ok(cues.at(-1).end <= video.durationSeconds + 1, "captions run past the end of the video");
      assert.ok(cues[0].start < 3, "the first caption starts late");
    });

    test("SRT download matches the WebVTT cue for cue", () => {
      const vtt = vttCues(read(publicFile(video.captions)));
      const srt = [...read(publicFile(video.captionsSrt)).matchAll(/^\d+\r?\n\d{2}:\d{2}:\d{2},\d{3} --> /gm)];
      assert.equal(srt.length, vtt.length, "SRT and VTT have different numbers of cues");
    });

    test("captions say what the transcript says, in the same order", () => {
      const fromCaptions = words(vttCues(read(publicFile(video.captions))).map((c) => c.lines.join(" ")).join(" "));
      const fromTranscript = words(video.transcript.join(" "));
      assert.deepEqual(fromCaptions, fromTranscript, "captions and the on-page transcript differ");
    });

    test("quiz is complete: valid answer index, feedback for both outcomes", () => {
      assert.ok(video.quiz.length >= 3, "a knowledge check needs at least three questions");
      for (const q of video.quiz) {
        assert.ok(q.options.length >= 2 && q.options.length <= 4);
        assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length, "correct is not a valid option index");
        assert.ok(q.whenCorrect.length > 20 && q.whenWrong.length > 20, "feedback is missing for a question");
        assert.equal(new Set(q.options).size, q.options.length, "duplicate answer options");
      }
    });

    test("it is embedded on the one service page that names it, and has its own watch page", () => {
      const service = videoService(video);
      const servicePage = read(path.join(outDir, `${service.href.replace(/^\//, "")}.html`));
      assert.ok(servicePage.includes(video.mp4), "the service page does not embed the video");
      assert.ok(servicePage.includes(`href="${videoGuidePath(video)}"`), "the service page does not link to the watch page");
      const watch = read(path.join(outDir, `${videoGuidePath(video).replace(/^\//, "")}.html`));
      assert.ok(watch.includes(video.mp4), "the watch page does not embed the video");
      assert.ok(watch.includes(`href="${service.href}"`), "the watch page does not link back to the service page");
      assert.ok(watch.includes(`<link rel="canonical" href="${BASE}${videoGuidePath(video)}"`), "the watch page is not self-canonical");
      assert.ok(watch.includes(video.pageTitle), "the watch page title is not the video's pageTitle");
    });

    test("it is in the search index with the video guides label", () => {
      const fragments = path.join(repoRoot, "public/pagefind/fragment");
      assert.ok(fs.existsSync(fragments), "run the build first: the search index is missing");
      const urls = fs.readdirSync(fragments).map((name) => {
        const text = zlibText(path.join(fragments, name));
        return JSON.parse(text.slice(text.indexOf("{"))).url;
      });
      assert.ok(urls.includes(`${videoGuidePath(video)}/`), `${video.id} is not in the search index`);
    });
  });
}

import { gunzipSync } from "node:zlib";
function zlibText(file) {
  return gunzipSync(fs.readFileSync(file)).toString("utf8");
}
