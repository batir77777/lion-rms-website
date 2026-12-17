// Guards for /coverage ("Where We Work: London and the Home Counties").
//
// Reads the BUILT page (.next/server/app/coverage.html). Run `npm run build`
// first, as for the other built-output suites.
//
// These pin the things that are easy to break unnoticed: the page is
// indexable and in the sitemap, it never implies a physical office, it lists
// every enforcing authority and the article 25 exceptions, and its sideways-
// scrolling table can be reached from the keyboard.

import { test, describe, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const file = path.join(repoRoot, ".next/server/app/coverage.html");

let html = "";
let text = "";
before(() => {
  html = fs.readFileSync(file, "utf8");
  const body = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  text = body.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
});

describe("coverage page: search", () => {
  test("it is indexable, self-canonical and has the agreed title", () => {
    assert.match(html, /<meta name="robots" content="index, follow"/);
    assert.match(html, /<link rel="canonical" href="https:\/\/www\.lionrms\.uk\/coverage"/);
    assert.match(html, /<title>Where We Work: London and the Home Counties \| Lion RMS<\/title>/);
  });

  test("it has exactly one h1", () => {
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1);
  });

  test("it is listed in the sitemap source", () => {
    const sitemap = fs.readFileSync(path.join(repoRoot, "app/sitemap.ts"), "utf8");
    assert.match(sitemap, /"\/coverage"/);
  });
});

describe("coverage page: what it says", () => {
  test("it says these are areas covered and visited, not office locations", () => {
    assert.match(text, /not office locations/);
    assert.ok(!/\b(our|head|branch|regional) offices?\b/i.test(text), "wording implies an office");
    assert.ok(!/\bbranch(es)?\b/i.test(text), "wording implies a branch");
  });

  test("it names the enforcing authority for London and each of the six counties", () => {
    for (const name of [
      "London Fire Brigade",
      "Hertfordshire Fire and Rescue Service",
      "Essex County Fire and Rescue Service",
      "Kent Fire and Rescue Service",
      "Surrey Fire and Rescue Service",
      "Buckinghamshire Fire & Rescue Service",
      "Royal Berkshire Fire and Rescue Service",
    ]) {
      assert.ok(text.replace(/&amp;/g, "&").includes(name), `missing ${name}`);
    }
  });

  test("it lists the article 25 exceptions and the housing-authority note", () => {
    assert.match(text, /When it is not the fire and rescue service/);
    for (const who of ["Health and Safety Executive", "Office for Nuclear Regulation", "Ministry of Defence"]) {
      assert.ok(text.includes(who), `missing ${who}`);
    }
    assert.match(text, /Rented homes and blocks of flats/);
  });

  test("it records when the authorities were checked", () => {
    assert.match(text, /checked on 17 December 2026/);
  });

  test("it makes none of the claims the site must not make", () => {
    assert.ok(!/BAFE|NAFRAR|same[- ]day|EBRD|Uzbek|Tashkent/i.test(text));
  });
});

describe("coverage page: accessibility", () => {
  test("the sideways-scrolling table region is focusable and named, so keyboard users can scroll it", () => {
    const region = html.match(/<div role="region"[^>]*overflow-x-auto[^>]*>/);
    assert.ok(region, "no scroll region wrapper found");
    assert.match(region[0], /tabindex="0"/i);
    assert.match(region[0], /aria-label="[^"]+"/);
  });

  test("the table has a caption and column headers", () => {
    assert.match(html, /<caption[^>]*>[^<]+<\/caption>/);
    assert.ok((html.match(/<th scope="col"/g) ?? []).length >= 3);
  });
});
