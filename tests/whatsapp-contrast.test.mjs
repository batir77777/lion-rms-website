import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

// The mobile contact bar must keep WCAG AA contrast (4.5:1) for white text on
// each button background. Brand-green #25D366 measured 1.98:1.
const lum = (hex) => {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const f = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

test("every arbitrary-hex background in the mobile contact bar passes AA against white text", () => {
  const src = fs.readFileSync("components/FloatingContact.tsx", "utf8");
  const code = src.slice(src.indexOf("export default function"));
  const hexes = [...code.matchAll(/(?:bg|active:bg)-\[(#[0-9A-Fa-f]{6})\]/g)].map((m) => m[1]);
  assert.ok(hexes.length >= 2, "expected the WhatsApp button colours to be found");
  for (const hex of hexes) {
    assert.ok(ratio("#FFFFFF", hex) >= 4.5, `${hex} is ${ratio("#FFFFFF", hex).toFixed(2)}:1 against white`);
  }
});

test("the bar is a labelled region", () => {
  const src = fs.readFileSync("components/FloatingContact.tsx", "utf8");
  assert.match(src, /role="region"\s+aria-label="Quick contact"/);
});
