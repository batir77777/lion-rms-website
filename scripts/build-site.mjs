/*
 * Build the site, with its search index, on any host.
 *
 * The search index is made from the finished pages and served from
 * public/pagefind/. That used to work as two steps: `next build`, then the
 * index. Vercel builds Next.js 16 through an adapter that runs INSIDE
 * `next build`: it moves the finished pages out of .next/server/app and copies
 * public/ straight away. An index made afterwards has nothing to read, and
 * would not be published even if it had.
 *
 * So the index is made from a plain build first. When the host supplies an
 * adapter (NEXT_ADAPTER_PATH), the site is then built again with it, and the
 * index is already in public/ to be copied. Without an adapter there is one
 * build, as before.
 */

import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";

const run = (label, args, env = process.env) => {
  const { status, error } = spawnSync(process.execPath, args, { stdio: "inherit", env });
  if (error || status !== 0) {
    console.error(`\n  Site build stopped: ${label} failed.${error ? ` ${error.message}` : ""}\n`);
    process.exit(status || 1);
  }
};

const NEXT_BUILD = ["node_modules/next/dist/bin/next", "build", "--webpack"];
const { NEXT_ADAPTER_PATH: adapter, ...withoutAdapter } = process.env;

run("next build", NEXT_BUILD, withoutAdapter);
run("the search index", ["scripts/build-search-index.mjs"]);

if (adapter) {
  console.log("\n  Search index ready. Building again with the host's adapter.\n");
  run("next build with the host's adapter", NEXT_BUILD);
  if (!existsSync("public/pagefind/pagefind-entry.json")) {
    console.error("\n  Site build stopped: the search index is missing after the final build.\n");
    process.exit(1);
  }
}
