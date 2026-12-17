// One breadcrumb landmark per page (17 December 2026).
//
// The Knowledge Centre index pages once rendered two <nav aria-label="Breadcrumb">
// landmarks: the trail inside the hero and a second, identical one at the top of
// the body. Screen-reader users heard the same navigation twice. The hero trail
// stays; this pins that nothing adds the body copy back.

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(repoRoot, ".next", "server", "app");
const htmlOf = (route) => fs.readFileSync(path.join(outDir, `${route.replace(/^\//, "")}.html`), "utf8");
const landmarks = (html) => (html.match(/<nav[^>]*aria-label="Breadcrumb"/g) ?? []).length;

describe("Breadcrumb landmarks", () => {
  for (const route of [
    "/knowledge",
    "/glossary",
    "/guides",
    "/standards",
    "/legislation",
    "/news",
    "/downloads",
  ]) {
    test(`${route} has exactly one breadcrumb navigation`, () => {
      assert.equal(landmarks(htmlOf(route)), 1);
    });
  }
});
