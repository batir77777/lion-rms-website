// The service-video library: the five further service videos hold to the standard the first one set.
// The seventh video, the Compliance Platform, has its own block at the end of "the set".
//
// tests/video-registry.test.mjs already loops over every registered video for
// assets, captions, quiz, watch page, sitemap and search. tests/explainer-video.test.mjs
// proves the first video in detail. This file proves what is specific to the
// five further videos: where each one is embedded (three service categories
// and two bespoke pages), that the embed matches the first video's player
// settings, accessibility and structured data, and the claims each page must
// not make. It reads the BUILT output, so run `npm run build` first.

import { test, describe, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EXPLAINER_VIDEOS, videoGuides, videoGuidePath, videoService, FRA_EXPLAINER } from "@/lib/videos";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const outDir = path.join(repoRoot, ".next/server/app");
const read = (p) => fs.readFileSync(p, "utf8");
const page = (route) => read(path.join(outDir, `${route === "/" ? "index" : route.replace(/^\//, "")}.html`));
const jsonLdBlocks = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) =>
    JSON.parse(m[1].replace(/\\u003c/gi, "<").replace(/\\u003e/gi, ">").replace(/\\u0026/gi, "&"))
  );
const visibleText = (h) =>
  h
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

// The five further videos, by registry key, and where each one is embedded.
const FURTHER = {
  "fs-what-is": { route: "/services/fire-engineering", enquiry: "/contact?service=fire-strategy" },
  "hs-what-happens": { route: "/services/health-safety", enquiry: "/contact?service=health-safety" },
  "construction-inspection": { route: "/services/construction-health-safety", enquiry: "/contact" },
  "legionella-what-is": { route: "/services/legionella-risk-assessment", enquiry: "/contact?service=legionella-risk-assessment" },
  "iosh-managing-safely": { route: "/training/iosh-managing-safely", enquiry: "/contact?service=iosh-managing-safely" },
};

before(() => {
  if (!fs.existsSync(outDir)) throw new Error("run `npm run build` before this suite: it asserts on built HTML");
});

describe("six-video library: the set", () => {
  test("seven videos are registered: the first, the five further service videos, then the platform", () => {
    assert.equal(videoGuides().length, 7);
    assert.deepEqual(Object.keys(EXPLAINER_VIDEOS), ["fra-what-happens", ...Object.keys(FURTHER), "platform-how-it-works"]);
    assert.equal(EXPLAINER_VIDEOS["fra-what-happens"], FRA_EXPLAINER);
  });

  test("each further video is embedded on the page we intend, and nowhere else", () => {
    for (const [key, where] of Object.entries(FURTHER)) {
      const video = EXPLAINER_VIDEOS[key];
      const service = videoService(video);
      assert.equal(service.href, where.route, `${key} is wired to ${service.href}, not ${where.route}`);
      assert.equal(service.enquiryHref, where.enquiry, `${key} enquiry link`);
      for (const route of ["/", "/services", "/training", "/knowledge"]) {
        if (route === where.route) continue;
        assert.ok(!page(route).includes(video.mp4), `${key} is embedded on ${route}`);
      }
    }
  });

  test("the video index lists all seven", () => {
    const html = page("/knowledge/videos");
    for (const v of videoGuides()) assert.ok(html.includes(`href="${videoGuidePath(v)}"`), `${v.id} missing from the index`);
  });

  test("the sitemap lists the seven guides, each with a duration that matches the record", () => {
    const xml = read(path.join(outDir, "sitemap.xml.body"));
    assert.equal((xml.match(/<video:video>/g) ?? []).length, 7);
    for (const v of videoGuides()) {
      assert.ok(xml.includes(`<video:duration>${v.durationSeconds}</video:duration>`), `${v.id} duration`);
    }
  });

  test("the platform video: embedded on the platform page, with demonstration links and truthful claims", () => {
    const v = EXPLAINER_VIDEOS["platform-how-it-works"];
    const platform = page("/compliance-platform");
    assert.equal((platform.match(/<video\b/g) ?? []).length, 1);
    assert.match(platform.match(/<video\b[^>]*>/)[0], /preload="none"/);
    assert.ok(visibleText(platform).includes(v.aiDisclosure));
    assert.ok(!platform.includes("platform-intro-v1"), "the replaced video is still on the platform page");
    const watch = page(videoGuidePath(v));
    assert.ok(watch.includes('href="/contact?service=platform-demo"'));
    assert.ok(visibleText(watch).includes("Request a Demonstration"));
    // The platform is ready for clients; Ask Lion is not switched on for customers yet.
    assert.match(v.transcript.join(" "), /The Lion RMS Compliance Platform is ready now, as part of the service we provide to our clients\. Ask Lion, our AI-assisted support, is coming next\./);
    assert.match(v.watchNote, /not yet generally available/);
    // Not offered today, so never claimed in the record.
    assert.doesNotMatch(JSON.stringify(v), /remind|notification|compliance register|ISO \d|international/i);
  });
});

for (const [key, where] of Object.entries(FURTHER)) {
  const video = EXPLAINER_VIDEOS[key];
  const trackFile = video.captions.replace("/videos/", "");

  describe(`six-video library: ${video.id}`, () => {
    for (const [label, route] of [
      ["service page", where.route],
      ["watch page", videoGuidePath(video)],
    ]) {
      test(`${label}: click-to-play, deferred loading, English (UK) captions, poster`, () => {
        const html = page(route);
        const tag = html.match(/<video\b[^>]*>/);
        assert.ok(tag, "no <video> element");
        assert.match(tag[0], /preload="none"/);
        assert.doesNotMatch(tag[0], /autoplay/i);
        assert.doesNotMatch(tag[0], /\sloop\b/i);
        assert.match(tag[0], /poster="/);
        assert.match(tag[0], /playsinline/i);
        assert.match(html, /<track[^>]+kind="captions"[^>]+srcLang="en-GB"/i);
        assert.ok(html.includes(trackFile), "the caption track is not this video's");
        assert.equal((html.match(/<video\b/g) ?? []).length, 1, "more than one video on the page");
      });

      test(`${label}: transcript in the HTML, disclosure visible, quiz with no-JavaScript fallback`, () => {
        const html = page(route);
        const text = visibleText(html);
        assert.match(html, /<details[^>]*>[\s\S]*Read the transcript[\s\S]*<\/details>/);
        for (const line of video.transcript) assert.ok(text.includes(line), `transcript line missing: ${line}`);
        assert.ok(text.includes(video.aiDisclosure), "the AI disclosure is not visible beside the player");
        assert.match(html, /Test your understanding/);
        assert.match(html, /<noscript>/);
        assert.ok(text.includes(video.enquiryHeading ?? "Talk to us about your premises"));
      });

      test(`${label}: enquiry routes and the phone link`, () => {
        const html = page(route);
        assert.ok(html.includes(`href="${where.enquiry}"`), `no link to ${where.enquiry}`);
        assert.match(html, /href="\/contact"/);
        assert.match(html, /href="tel:\+447766317818"/);
      });

      test(`${label}: exactly one VideoObject with the fields Google needs`, () => {
        const videos = jsonLdBlocks(page(route)).filter((b) => b["@type"] === "VideoObject");
        assert.equal(videos.length, 1);
        const v = videos[0];
        assert.equal(v.name, video.title);
        assert.equal(v.duration, `PT${video.durationSeconds}S`);
        assert.equal(v.inLanguage, "en-GB");
        assert.equal(v.contentUrl, `https://www.lionrms.uk${video.mp4}`);
        assert.ok(Array.isArray(v.thumbnailUrl) && v.thumbnailUrl.every((u) => u.startsWith("https://")));
        assert.ok(v.transcript && v.transcript.length > 100);
        assert.match(v.uploadDate, /^\d{4}-\d{2}-\d{2}/);
      });
    }

    test("the service page links to the watch page and the watch page links back to the service", () => {
      const service = videoService(video);
      assert.ok(page(where.route).includes(`href="${videoGuidePath(video)}"`));
      assert.ok(page(videoGuidePath(video)).includes(`href="${service.href}"`));
    });

    test("the watch page shows this video's own footing line, not another video's", () => {
      const text = visibleText(page(videoGuidePath(video)));
      assert.ok(text.includes(video.watchNote));
      for (const other of videoGuides()) {
        if (other !== video && other.watchNote) assert.ok(!text.includes(other.watchNote), `${other.id}'s note is on ${video.id}'s page`);
      }
      assert.ok(!text.includes("It is not a fire risk assessment") || video === FRA_EXPLAINER);
    });

    test("every related-reading link on the watch page resolves to a built page", () => {
      const html = page(videoGuidePath(video));
      const hrefs = [...html.matchAll(/href="(\/(?:services|training|guides|legislation|standards|glossary)\/[a-z0-9-]+)"/g)].map((m) => m[1]);
      assert.ok(hrefs.length >= 3, "too few related links");
      for (const h of new Set(hrefs)) assert.ok(fs.existsSync(path.join(outDir, `${h.slice(1)}.html`)), `${h} is not a built page`);
    });
  });
}

describe("six-video library: claims the pages must not make", () => {
  const textOf = (v) =>
    [v.title, v.lead, v.pageTitle, v.pageDescription, v.description, v.onScreenText, v.visualDescription, v.aiDisclosure, ...v.transcript,
      ...v.quiz.flatMap((q) => [q.question, ...q.options, q.whenCorrect, q.whenWrong])].join(" ");

  test("no video record names the airport project, EBRD, Uzbekistan, Tashkent, BAFE or NAFRAR, or promises a same-day reply", () => {
    for (const v of videoGuides()) {
      assert.doesNotMatch(textOf(v), /EBRD|Uzbek|Tashkent|airport|BAFE|NAFRAR|same[- ]day/i, `${v.id} makes a claim the site must not make`);
    }
  });

  test("Lion RMS's own work is described as observation, never as verification, certification or a compliance check", () => {
    for (const v of videoGuides()) {
      assert.doesNotMatch(textOf(v), /\b(certif(y|ies|ied)|verif(y|ies|ied)|confirm(s|ed)? compliance|inspect against)\b/i, `${v.id} uses a banned verb`);
    }
  });

  test("the Legionella video says nothing about qualifications, certificates or expiry", () => {
    const v = EXPLAINER_VIDEOS["legionella-what-is"];
    assert.doesNotMatch(textOf(v), /qualif|certificat|expir|accredit|UKAS|insur/i);
    assert.doesNotMatch(textOf(v), /sampl|flush|disinfect|descal|temperature of|°C|degrees/i, "the video strays outside assessment and advice");
  });

  test("the IOSH video and its watch page carry no IOSH logo and no Approved Centre Number", () => {
    const v = EXPLAINER_VIDEOS["iosh-managing-safely"];
    assert.doesNotMatch(textOf(v), /Approved Centre/i);
    const watch = page(videoGuidePath(v));
    assert.doesNotMatch(watch, /Approved Centre/i);
    assert.doesNotMatch(watch, /\/img\/iosh\//);
  });

  test("the IOSH video never says Lion RMS is, or is not, an approved training provider", () => {
    const v = EXPLAINER_VIDEOS["iosh-managing-safely"];
    assert.doesNotMatch(textOf(v), /approved (training )?(provider|centre)|accredited|authorised/i);
  });

  test("the construction video states no inspection interval", () => {
    const v = EXPLAINER_VIDEOS["construction-inspection"];
    assert.doesNotMatch(textOf(v), /\b(7|seven)[- ]day|weekly|every (seven|7) days|every week/i);
  });
});

describe("six-video library: jurisdiction line, hub and captions", () => {
  test("the first video keeps the original quiz footnote; each further video shows its own", () => {
    const fraWatch = visibleText(page("/knowledge/videos/" + FRA_EXPLAINER.id));
    assert.ok(
      fraWatch.includes("General information for England and Wales. Different legislation applies in Scotland and Northern Ireland. This is not a fire risk assessment and is not advice on any particular premises."),
      "the first video's quiz footnote changed",
    );
    assert.equal(FRA_EXPLAINER.quizFootnote, undefined, "the first video must keep the component default");
    for (const v of videoGuides().filter((x) => x.id !== FRA_EXPLAINER.id)) {
      assert.ok(v.quizFootnote, `${v.id} has no quizFootnote`);
      const text = visibleText(page(videoGuidePath(v))).replace(/\s+/g, " ");
      assert.ok(text.includes(v.quizFootnote), `${v.id}: the watch page does not show its own footnote`);
      assert.equal(/not a fire risk assessment/.test(text), v.id === FRA_EXPLAINER.id, `${v.id}: shows the wrong 'not a ...' line`);
    }
  });

  test("the first video's pages carry no footnote prop at all (an undefined prop would change their serialised data and hash)", () => {
    for (const route of ["/services/fire-safety", "/knowledge/videos/" + FRA_EXPLAINER.id]) {
      const html = page(route);
      assert.ok(!/footnote/.test(html), `${route} now carries a footnote prop in its serialised data`);
    }
  });

  test("the fire strategy video says England only, never England and Wales (Welsh reg. 38 differs)", () => {
    const v = videoGuides().find((x) => /fire-strategy/.test(x.id));
    for (const field of [v.aiDisclosure, v.watchNote, v.quizFootnote]) {
      assert.match(field, /England/);
      assert.doesNotMatch(field, /England and Wales/);
    }
  });

  test("the Knowledge Centre hub lists all seven videos in a two-column list", () => {
    const hub = page("/knowledge");
    for (const v of videoGuides()) assert.ok(hub.includes(`href="${videoGuidePath(v)}"`), `${v.id} is missing from the hub`);
  });

  test("captions never write the course name without its registered mark", () => {
    for (const ext of ["vtt", "srt"]) {
      const text = read(path.join(repoRoot, "public/videos", `managing-safely-v1.en-GB.${ext}`)).replace(/\r?\n/g, " ");
      assert.doesNotMatch(text, /Managing Safely(?!®)/, `${ext}: Managing Safely without ®`);
    }
  });
});
