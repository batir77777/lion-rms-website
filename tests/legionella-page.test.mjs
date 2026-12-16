import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// Copy rules for /services/legionella-risk-assessment (director's instruction,
// 14 December 2026). The page is assessment and advice only, states the
// makes no claim about anyone's qualifications, certificates, refresher
// training or expiry dates (director's instruction of 14 December 2026), and
// makes no insurance, accreditation, sampling or remedial-work claim.
const root = path.resolve(import.meta.dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const SRC = read("app/services/legionella-risk-assessment/page.tsx");
// Strip comments: the header comment legitimately names what the page must not say.
const COPY = SRC.replace(/\/\*[\s\S]*?\*\//g, " ");

describe("Legionella risk assessment page copy rules", () => {
  test("names ACoP L8 and HSG274 Part 2", () => {
    assert.match(COPY, /\bL8\b/);
    assert.match(COPY, /HSG274 Part 2/);
  });

  test("makes no qualification, certificate, refresher or expiry claim", () => {
    for (const re of [/City &(amp;)? Guilds/i, /qualif/i, /certificat/i, /refresher/i, /expir/i, /valid for/i, /holds a\b/i, /\bLC[123]\b/, /\bNVQ\b/, /CMIOSH|Chartered Member/i]) {
      assert.ok(!re.test(COPY), `forbidden qualification wording ${re}`);
    }
  });

  test("makes no insurance, accreditation or scheme claim", () => {
    for (const re of [/insur/i, /UKAS/, /ISO ?17020/, /accredited/i, /certified/i, /approved by/i, /member of the (Legionella|Water)/i, /L8 compliant/i, /guarantee/i]) {
      assert.ok(!re.test(COPY), `forbidden claim ${re}`);
    }
  });

  test("never offers sampling, flushing, disinfection or remedial work", () => {
    // Work at sentence level over whitespace-normalised copy (JSX wraps lines).
    // These words may appear only in sentences that say we do NOT do them, or
    // that report what HSE says, or in FAQ questions that merely ask.
    const text = COPY.replace(/\s+/g, " ");
    const sentences = text.split(/(?<=[.?!]["'`]?)\s+/).filter((x) => /sampl|flush|disinfect|descal|remedial|monitoring programme/i.test(x));
    assert.ok(sentences.length >= 3);
    for (const x of sentences) {
      assert.match(
        x,
        /\bnot\b|\bNo\.|assess and advise|Do you|Where the assessment identifies work|^\W*q:/i,
        `sentence could read as an offer: ${x.slice(0, 120)}`
      );
    }
  });

  test("states no price or turnaround time", () => {
    assert.ok(!/£\s?\d/.test(COPY));
    assert.ok(!/(within|in) \d+ (hours|days|working days)/i.test(COPY));
  });

  test("is in the sitemap source and linked from Health & Safety", () => {
    assert.match(read("app/sitemap.ts"), /"\/services\/legionella-risk-assessment"/);
    assert.match(read("lib/site.ts"), /href: "\/services\/legionella-risk-assessment"/);
  });

  test("homepage, services index, menu, footer and residential sector all link to the page", async () => {
    const { HOMEPAGE_SERVICE_CLUSTERS, SERVICE_MENU, FOOTER_SERVICE_LINKS, getSector } = await import("../lib/site.ts");
    const href = "/services/legionella-risk-assessment";
    const card = HOMEPAGE_SERVICE_CLUSTERS.flatMap((c) => c.cards).find((c) => c.href === href);
    assert.ok(card, "homepage card missing");
    assert.equal(card.title, "Legionella Risk Assessment");
    assert.ok(SERVICE_MENU.flatMap((g) => g.items).some((i) => i.href === href), "services menu entry missing");
    assert.ok(FOOTER_SERVICE_LINKS.some((l) => l.href === href), "footer link missing");
    assert.ok(getSector("residential-blocks-hmos").relatedLinks.some((l) => l.href === href), "sector link missing");
    assert.match(read("app/services/page.tsx"), /href="\/services\/legionella-risk-assessment"/);
  });

  test("the new homepage, index and sector copy carries no qualification, certificate, refresher, expiry or insurance wording", async () => {
    const { HOMEPAGE_SERVICE_CLUSTERS, getSector } = await import("../lib/site.ts");
    const card = HOMEPAGE_SERVICE_CLUSTERS.flatMap((c) => c.cards).find((c) => c.href === "/services/legionella-risk-assessment");
    const indexBlock = read("app/services/page.tsx").split("Also available")[1].split("Compliance Check promo")[0];
    const copy = [card.title, card.desc, indexBlock, JSON.stringify(getSector("residential-blocks-hmos").relatedLinks)].join(" ");
    for (const re of [/qualif/i, /certificat/i, /refresher/i, /expir/i, /valid for/i, /insur/i, /accredit/i, /CMIOSH|Chartered Member/i, /\bLC[123]\b/]) {
      assert.ok(!re.test(copy), `forbidden wording ${re}`);
    }
    assert.match(card.desc, /Assessment and advice only/);
  });

  test("every description states the same scope: domestic hot and cold water systems in residential, commercial and workplace premises", async () => {
    // Director's instruction of 15 December 2026. One scope sentence, everywhere
    // the service is described, so the page, cards and Health & Safety listing
    // cannot drift apart.
    const SCOPE = /domestic hot and cold water systems in residential, commercial and workplace premises/i;
    const { HOMEPAGE_SERVICE_CLUSTERS } = await import("../lib/site.ts");
    const homeCard = HOMEPAGE_SERVICE_CLUSTERS.flatMap((c) => c.cards).find((c) => c.href === "/services/legionella-risk-assessment");
    assert.match(homeCard.desc, SCOPE, "homepage card");
    const site = read("lib/site.ts").replace(/\s+/g, " ");
    assert.match(site, /name: "Legionella Risk Assessments", desc: "Legionella risk assessments of domestic hot and cold water systems in residential, commercial and workplace premises/, "Health & Safety listing");
    assert.match(site, /title: "Legionella Risk Assessment",\s*body: "Legionella risk assessments of domestic hot and cold water systems in residential, commercial and workplace premises/, "also-available strip data");
    assert.match(read("app/services/page.tsx").replace(/\s+/g, " "), SCOPE, "services index");
    assert.match(read("lib/download-next-steps.ts"), SCOPE, "download next steps");
    const page = SRC.replace(/\s+/g, " ");
    assert.match(page, new RegExp("META_DESCRIPTION =\\s*\"Legionella risk assessments of " + SCOPE.source.replace(/\//g, "\\/"), "i"), "meta description");
    assert.match(page, /Domestic hot and cold water systems in residential, commercial and workplace premises\. It does not cover/, "FAQ answer");
    assert.match(page, /What we assess[\s\S]*Domestic hot and cold water systems in residential, commercial and workplace premises\./, "What we assess intro");
    // The old, narrower or wider phrasings must not survive anywhere.
    for (const old of [/water systems in commercial, residential and workplace premises/i, /homes, blocks and workplaces/i]) {
      assert.ok(!old.test(site) && !old.test(page), `stale scope wording ${old}`);
    }
  });

  test("the enquiry preset exists in the contact form (label and option)", () => {
    const form = read("components/ContactForm.tsx");
    assert.match(form, /"legionella-risk-assessment": "Request a Legionella Risk Assessment"/);
    assert.match(form, /<option value="legionella-risk-assessment">/);
  });
});
