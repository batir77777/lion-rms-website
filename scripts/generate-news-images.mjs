// Generates the news featured-image library (public/images/news).
//
// Every image is an ORIGINAL vector illustration drawn in code, in the Lion RMS
// palette. None is a photograph, none depicts a real incident, person, product
// or premises, and none reproduces a third party's work. The template labels
// every one of them "Illustrative image" (lib/news-images.ts), so a reader can
// never mistake one for a photograph of what a report describes.
//
// Output per image, all deterministic:
//   <key>-640.webp, <key>-1024.webp, <key>-1600.webp   responsive set, 16:9
//   <key>-og.jpg                                       1200x630 social image
//
// Re-run with:  node scripts/generate-news-images.mjs
// The generated files are committed; nothing here runs at build time.

import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, "..", "public", "images", "news");
fs.mkdirSync(outDir, { recursive: true });

const W = 1600;
const H = 900;

const NAVY = "#060e1f";
const NAVY2 = "#0c1f3f";
const GREEN = "#082218";
const TEAL = "#0e7490";
const TEAL2 = "#0f766e";
const GLOW = "#0ea5a0";
const PALE = "#e6f4f4";
const MID = "#12335c";

const defs = (id = "g") => `
  <defs>
    <linearGradient id="${id}-sky" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${NAVY}"/>
      <stop offset="0.55" stop-color="${NAVY2}"/>
      <stop offset="1" stop-color="${GREEN}"/>
    </linearGradient>
    <radialGradient id="${id}-glow" cx="0.5" cy="1" r="0.75">
      <stop offset="0" stop-color="${GLOW}" stop-opacity="0.55"/>
      <stop offset="0.6" stop-color="${TEAL}" stop-opacity="0.12"/>
      <stop offset="1" stop-color="${TEAL}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${id}-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#050b18"/>
      <stop offset="1" stop-color="#03070f"/>
    </linearGradient>
  </defs>`;

const backdrop = (id = "g") => `
  ${defs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-sky)"/>
  <rect width="${W}" height="${H}" fill="url(#${id}-glow)"/>`;

const stars = () => {
  let s = "";
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) {
    s += `<circle cx="${Math.round(rnd() * W)}" cy="${Math.round(rnd() * H * 0.5)}" r="${(0.8 + rnd() * 1.4).toFixed(1)}" fill="${PALE}" opacity="${(0.12 + rnd() * 0.25).toFixed(2)}"/>`;
  }
  return s;
};

// --- 1. industrial premises: factory, stacks and storage tanks, calm dusk ----
function industrialPremises() {
  let s = backdrop() + stars() + SCENE_OPEN;
  // far hills of tanks and low sheds
  s += `<rect x="0" y="650" width="${W}" height="250" fill="url(#g-ground)"/>`;
  // storage tanks
  const tank = (x, w, h, c) => `
    <rect x="${x}" y="${690 - h}" width="${w}" height="${h}" rx="${w / 8}" fill="${c}"/>
    <rect x="${x}" y="${690 - h}" width="${w}" height="${h * 0.12}" rx="${w / 8}" fill="#ffffff" opacity="0.06"/>
    <rect x="${x + w * 0.18}" y="${690 - h}" width="${w * 0.07}" height="${h}" fill="#ffffff" opacity="0.05"/>`;
  s += tank(190, 170, 190, MID) + tank(380, 120, 150, "#0f2a4d") + tank(1260, 190, 210, MID) + tank(1450, 100, 140, "#0f2a4d");
  // main factory block
  s += `<rect x="520" y="470" width="560" height="220" fill="#0b1a33"/>`;
  s += `<polygon points="520,470 640,410 760,470 880,410 1000,470 1080,470 1080,690 520,690" fill="#0d213f"/>`;
  s += `<polygon points="520,470 640,410 760,470" fill="#10294d"/><polygon points="760,470 880,410 1000,470" fill="#10294d"/>`;
  // chimneys
  s += `<rect x="1110" y="330" width="46" height="360" fill="#0c1d38"/><rect x="1104" y="322" width="58" height="16" fill="#12335c"/>`;
  s += `<rect x="1190" y="390" width="38" height="300" fill="#0c1d38"/><rect x="1185" y="383" width="48" height="14" fill="#12335c"/>`;
  // calm steam (soft, never smoke or flame)
  s += `<ellipse cx="1150" cy="290" rx="60" ry="26" fill="${PALE}" opacity="0.08"/><ellipse cx="1180" cy="250" rx="80" ry="30" fill="${PALE}" opacity="0.06"/>`;
  // lit windows
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 9; c++) {
      s += `<rect x="${548 + c * 56}" y="${520 + r * 70}" width="30" height="34" rx="3" fill="${GLOW}" opacity="${(0.28 + ((c + r) % 3) * 0.12).toFixed(2)}"/>`;
    }
  }
  // loading door
  s += `<rect x="760" y="610" width="110" height="80" fill="#050b18"/><rect x="760" y="610" width="110" height="10" fill="${TEAL2}" opacity="0.7"/>`;
  // pipework
  s += `<path d="M290 600 H520" stroke="#1d4a7a" stroke-width="10" fill="none"/><path d="M1080 580 H1260" stroke="#1d4a7a" stroke-width="10" fill="none"/>`;
  s += `<path d="M300 640 H520" stroke="${TEAL}" stroke-width="4" fill="none" opacity="0.7"/>`;
  // ground line and lights
  s += `<rect x="0" y="690" width="${W}" height="4" fill="${TEAL}" opacity="0.55"/>`;
  for (const x of [60, 440, 1000, 1400]) {
    s += `<rect x="${x}" y="625" width="4" height="65" fill="#1d4a7a"/><circle cx="${x + 2}" cy="622" r="9" fill="${GLOW}" opacity="0.8"/><circle cx="${x + 2}" cy="622" r="26" fill="${GLOW}" opacity="0.12"/>`;
  }
  return svg(s);
}

// --- 2. enforcement and the courts: columned building, calm ----------------
function enforcementAndCourts() {
  let s = backdrop() + stars() + SCENE_OPEN;
  s += `<rect x="0" y="690" width="${W}" height="210" fill="url(#g-ground)"/>`;
  const cx = W / 2;
  // pediment
  s += `<polygon points="${cx - 420},330 ${cx},190 ${cx + 420},330" fill="#10294d"/>`;
  s += `<polygon points="${cx - 360},320 ${cx},210 ${cx + 360},320" fill="#0c1f3f"/>`;
  s += `<circle cx="${cx}" cy="290" r="26" fill="none" stroke="${GLOW}" stroke-width="5" opacity="0.8"/>`;
  s += `<rect x="${cx - 440}" y="330" width="880" height="34" fill="#12335c"/>`;
  // columns
  for (let i = 0; i < 7; i++) {
    const x = cx - 390 + i * 130;
    s += `<rect x="${x}" y="364" width="52" height="270" fill="#0f2a4d"/><rect x="${x + 10}" y="364" width="9" height="270" fill="#ffffff" opacity="0.07"/>`;
    s += `<rect x="${x - 8}" y="364" width="68" height="14" fill="#12335c"/><rect x="${x - 8}" y="620" width="68" height="14" fill="#12335c"/>`;
  }
  // steps
  for (let i = 0; i < 4; i++) {
    s += `<rect x="${cx - 470 - i * 30}" y="${634 + i * 14}" width="${940 + i * 60}" height="14" fill="${i % 2 ? "#0d213f" : "#10294d"}"/>`;
  }
  // scales motif, abstract
  s += `<g stroke="${PALE}" stroke-width="5" fill="none" opacity="0.5" transform="translate(${cx} 480)">
    <path d="M0 -70 V70"/><path d="M-90 -50 H90"/>
    <path d="M-90 -50 L-124 10 H-56 Z" fill="${PALE}" fill-opacity="0.08"/>
    <path d="M90 -50 L56 10 H124 Z" fill="${PALE}" fill-opacity="0.08"/>
    <path d="M-30 70 H30"/></g>`;
  s += `<rect x="0" y="690" width="${W}" height="4" fill="${TEAL}" opacity="0.55"/>`;
  return svg(s);
}

// --- 3. regulation and guidance: stacked documents with checklist ----------
function regulationAndGuidance() {
  let s = backdrop() + stars() + SCENE_OPEN;
  const sheet = (x, y, rot, op) => `
    <g transform="translate(${x} ${y}) rotate(${rot})" opacity="${op}">
      <rect x="-190" y="-250" width="380" height="500" rx="18" fill="#10294d"/>
      <rect x="-190" y="-250" width="380" height="500" rx="18" fill="none" stroke="${TEAL}" stroke-opacity="0.5" stroke-width="3"/>
    </g>`;
  s += sheet(700, 470, -9, 0.55) + sheet(790, 450, -3, 0.8);
  // front sheet
  s += `<g transform="translate(900 440) rotate(4)">
    <rect x="-200" y="-270" width="400" height="540" rx="20" fill="#f4fafa"/>
    <rect x="-200" y="-270" width="400" height="86" rx="20" fill="${TEAL2}"/>
    <rect x="-200" y="-230" width="400" height="46" fill="${TEAL2}"/>
    <rect x="-150" y="-240" width="170" height="14" rx="7" fill="#ffffff" opacity="0.9"/>
    <rect x="-150" y="-214" width="110" height="10" rx="5" fill="#ffffff" opacity="0.55"/>`;
  for (let i = 0; i < 5; i++) {
    const y = -130 + i * 74;
    s += `<rect x="-150" y="${y}" width="34" height="34" rx="8" fill="none" stroke="${TEAL}" stroke-width="4"/>
      ${i < 3 ? `<path d="M-143 ${y + 17} l9 9 l17 -20" stroke="${TEAL2}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
      <rect x="-90" y="${y + 3}" width="${190 - (i % 3) * 30}" height="12" rx="6" fill="#c9dede"/>
      <rect x="-90" y="${y + 21}" width="${130 - (i % 2) * 36}" height="10" rx="5" fill="#dcebeb"/>`;
  }
  s += `</g>`;
  // seal
  s += `<g transform="translate(1160 640)"><circle r="70" fill="${GLOW}" opacity="0.18"/><circle r="52" fill="none" stroke="${GLOW}" stroke-width="5" opacity="0.8"/><path d="M-20 4 l14 14 l28 -32" stroke="${PALE}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/></g>`;
  s += `<rect x="260" y="760" width="${W - 520}" height="3" fill="${TEAL}" opacity="0.35"/>`;
  return svg(s);
}

// --- 4. residential and commercial buildings --------------------------------
function buildingsAndFireSafety() {
  let s = backdrop() + stars() + SCENE_OPEN;
  s += `<rect x="0" y="720" width="${W}" height="180" fill="url(#g-ground)"/>`;
  const block = (x, w, floors, c) => {
    const h = floors * 62 + 30;
    let b = `<rect x="${x}" y="${720 - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${720 - h}" width="${w}" height="8" fill="#ffffff" opacity="0.07"/>`;
    const cols = Math.floor((w - 24) / 48);
    for (let r = 0; r < floors; r++) {
      for (let k = 0; k < cols; k++) {
        const lit = (r * 7 + k * 3 + x) % 5 < 2;
        b += `<rect x="${x + 20 + k * 48}" y="${720 - h + 28 + r * 62}" width="26" height="34" rx="3" fill="${lit ? GLOW : "#0a1a33"}" opacity="${lit ? 0.5 : 1}"/>`;
      }
    }
    return b;
  };
  s += block(180, 260, 7, "#0d213f") + block(470, 330, 9, "#10294d") + block(830, 250, 8, "#0d213f") + block(1110, 300, 6, "#10294d");
  // fire-door motif at ground level on the tallest block
  s += `<rect x="602" y="640" width="66" height="80" rx="3" fill="#050b18"/><rect x="602" y="640" width="66" height="9" fill="${TEAL2}"/><circle cx="660" cy="684" r="3.5" fill="${PALE}" opacity="0.7"/>`;
  s += `<rect x="0" y="720" width="${W}" height="4" fill="${TEAL}" opacity="0.55"/>`;
  return svg(s);
}

// --- 5. workplace inspection: clipboard and hard hat -----------------------
function workplaceInspection() {
  let s = backdrop() + stars() + SCENE_OPEN;
  s += `<rect x="0" y="760" width="${W}" height="140" fill="url(#g-ground)"/>`;
  // clipboard
  s += `<g transform="translate(640 440) rotate(-6)">
    <rect x="-210" y="-290" width="420" height="560" rx="22" fill="#10294d"/>
    <rect x="-186" y="-262" width="372" height="506" rx="12" fill="#f4fafa"/>
    <rect x="-70" y="-312" width="140" height="56" rx="14" fill="${TEAL2}"/>
    <circle cx="0" cy="-292" r="9" fill="${PALE}"/>`;
  for (let i = 0; i < 5; i++) {
    const y = -190 + i * 84;
    s += `<rect x="-140" y="${y}" width="36" height="36" rx="9" fill="none" stroke="${TEAL}" stroke-width="4"/>
      ${i !== 3 ? `<path d="M-132 ${y + 18} l9 9 l18 -21" stroke="${TEAL2}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
      <rect x="-80" y="${y + 4}" width="${200 - (i % 3) * 36}" height="13" rx="6.5" fill="#c9dede"/>
      <rect x="-80" y="${y + 23}" width="${140 - (i % 2) * 40}" height="10" rx="5" fill="#dcebeb"/>`;
  }
  s += `</g>`;
  // hard hat
  s += `<g transform="translate(1090 620)">
    <ellipse cx="0" cy="40" rx="190" ry="26" fill="${TEAL}"/>
    <path d="M-150 40 C-150 -120 150 -120 150 40 Z" fill="${GLOW}" opacity="0.92"/>
    <path d="M-150 40 C-150 -120 150 -120 150 40 Z" fill="none" stroke="#ffffff" stroke-opacity="0.18" stroke-width="3"/>
    <rect x="-34" y="-96" width="68" height="132" rx="12" fill="${TEAL2}"/>
    <path d="M-110 20 C-100 -70 -50 -96 -10 -100" stroke="#ffffff" stroke-opacity="0.35" stroke-width="7" fill="none" stroke-linecap="round"/>
  </g>`;
  s += `<rect x="0" y="760" width="${W}" height="4" fill="${TEAL}" opacity="0.55"/>`;
  return svg(s);
}

// The scene is drawn on a 1600x900 canvas then enlarged about the centre so the
// subject fills the frame and the ground band stays slim, including in the
// 1200x630 social crop.
const SCENE_OPEN = '<g transform="translate(-160 -38) scale(1.2)">';

function svg(body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</g></svg>`;
}

const IMAGES = {
  "industrial-premises": industrialPremises,
  "enforcement-and-courts": enforcementAndCourts,
  "regulation-and-guidance": regulationAndGuidance,
  "buildings-and-fire-safety": buildingsAndFireSafety,
  "workplace-inspection": workplaceInspection,
};

for (const [key, draw] of Object.entries(IMAGES)) {
  const buf = Buffer.from(draw());
  const base = sharp(buf, { density: 144 }).resize(W, H);
  for (const w of [640, 1024, 1600]) {
    const out = path.join(outDir, `${key}-${w}.webp`);
    await sharp(buf, { density: 144 }).resize(w, Math.round((w * H) / W)).webp({ quality: 78, effort: 6 }).toFile(out);
    console.log(path.relative(process.cwd(), out), fs.statSync(out).size);
  }
  const og = path.join(outDir, `${key}-og.jpg`);
  await base.clone().resize(1200, 630, { fit: "cover", position: "centre" }).jpeg({ quality: 82, mozjpeg: true }).toFile(og);
  console.log(path.relative(process.cwd(), og), fs.statSync(og).size);
}
