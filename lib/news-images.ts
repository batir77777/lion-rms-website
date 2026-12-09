/**
 * The news featured-image library.
 *
 * Why a closed library rather than any image path:
 *
 * - An automated brief adds exactly ONE file to a pull request (the gate's
 *   policy). It therefore cannot carry its own binary, and must not: an image
 *   arriving through an unattended pull request would be an unreviewed upload.
 *   It may only POINT at an image that is already here, which a person added.
 * - Every image listed here is an original illustration (see
 *   scripts/generate-news-images.mjs). None is a photograph, and none depicts a
 *   real incident, person, product or premises. The template therefore labels
 *   each one as illustrative, always, so a reader cannot mistake it for a
 *   photograph of what the report describes.
 * - A path not in this list fails the build (rule E3 in editorial-validation),
 *   so a typo or a hotlinked image cannot publish.
 *
 * Adding a licensed photograph later is a deliberate, reviewed change: add the
 * file, register it here with kind "photograph" and a credit, and the template
 * drops the "illustrative" label and shows the credit instead.
 */

export interface NewsImage {
  /** Social / structured-data image (1200x630 JPEG). This is `featuredImageSrc`. */
  src: string;
  kind: "illustration" | "photograph";
  /** Responsive WebP set, 16:9. */
  variants: { src: string; width: number }[];
  width: number;
  height: number;
  /** Required for a photograph; the licence line shown beneath it. */
  credit?: string;
  /** What the picture shows, for authors choosing one. Not used as alt text. */
  describes: string;
  /** Descriptive alt text used when an image is chosen automatically. */
  alt: string;
}

const set = (key: string) => [640, 1024, 1600].map((width) => ({
  src: `/images/news/${key}-${width}.webp`,
  width,
}));

export const NEWS_IMAGES: NewsImage[] = [
  {
    src: "/images/news/industrial-premises-og.jpg",
    kind: "illustration",
    variants: set("industrial-premises"),
    width: 1600,
    height: 900,
    alt: "Stylised illustration of a chemical works with storage tanks and chimneys at dusk",
    describes: "Stylised factory with storage tanks and chimneys at dusk. Chemical, manufacturing and industrial-premises stories.",
  },
  {
    src: "/images/news/enforcement-and-courts-og.jpg",
    kind: "illustration",
    variants: set("enforcement-and-courts"),
    width: 1600,
    height: 900,
    alt: "Stylised illustration of a columned court building with scales of justice",
    describes: "Stylised columned court building with scales. Prosecutions, sentencing and enforcement notices.",
  },
  {
    src: "/images/news/regulation-and-guidance-og.jpg",
    kind: "illustration",
    variants: set("regulation-and-guidance"),
    width: 1600,
    height: 900,
    alt: "Stylised illustration of checklist documents with an approval mark",
    describes: "Stylised checklist documents with an approval mark. Consultations, new regulations, standards and government guidance.",
  },
  {
    src: "/images/news/buildings-and-fire-safety-og.jpg",
    kind: "illustration",
    variants: set("buildings-and-fire-safety"),
    width: 1600,
    height: 900,
    alt: "Stylised illustration of residential and commercial blocks at night",
    describes: "Stylised residential and commercial blocks at night. Building fire safety, residential and mixed-use stories.",
  },
  {
    src: "/images/news/workplace-inspection-og.jpg",
    kind: "illustration",
    variants: set("workplace-inspection"),
    width: 1600,
    height: 900,
    alt: "Stylised illustration of an inspection checklist and a hard hat",
    describes: "Stylised inspection checklist and hard hat. Workplace inspections, campaigns, construction and general health and safety.",
  },
];

export function getNewsImage(src: string | undefined): NewsImage | undefined {
  return src ? NEWS_IMAGES.find((i) => i.src === src) : undefined;
}

/** The wording shown beneath every illustration. */
export const ILLUSTRATION_CAPTION =
  "Illustrative image only. It is not a photograph and does not show the incident, product or premises reported here.";

/** The fields of a news item that decide which illustration suits it. */
export interface NewsImageSubject {
  newsCategory: string;
  category?: string;
  tags?: readonly string[];
  relatedSectors?: readonly string[];
  featuredImageSrc?: string;
  featuredImageAlt?: string;
}

const INDUSTRIAL_SECTORS = ["manufacturing-industrial-safety", "industrial-warehousing", "construction-health-safety", "construction-developers"];
const INDUSTRIAL_TAGS = ["coshh-hazardous-substances", "asbestos", "dsear"];
const BUILDING_SECTORS = ["residential-blocks-hmos", "mixed-use-developments", "offices-commercial-workplaces"];

/**
 * Chooses the illustration for a news item. Pure and deterministic: the same
 * item always gets the same picture, and the result is always in the library.
 *
 * An image the author named explicitly (with its alt text) always wins. Otherwise
 * the subject decides, most specific signal first:
 * hazardous-industrial subject, then prosecution/enforcement, then regulatory
 * change, then buildings and fire safety, then a general inspection image.
 */
export function selectNewsImage(item: NewsImageSubject): { image: NewsImage; alt: string } {
  const explicit = getNewsImage(item.featuredImageSrc);
  if (explicit && item.featuredImageAlt) return { image: explicit, alt: item.featuredImageAlt };

  const pick = (key: string) => {
    const image = getNewsImage(`/images/news/${key}-og.jpg`) ?? NEWS_IMAGES[NEWS_IMAGES.length - 1];
    return { image, alt: image.alt };
  };
  const sectors = item.relatedSectors ?? [];
  const tags = item.tags ?? [];

  if (sectors.some((s) => INDUSTRIAL_SECTORS.includes(s)) || tags.some((t) => INDUSTRIAL_TAGS.includes(t))) {
    return pick("industrial-premises");
  }
  if (["prosecution", "enforcement"].includes(item.newsCategory)) return pick("enforcement-and-courts");
  if (["consultation", "standards-update", "government-guidance", "regulatory-change"].includes(item.newsCategory)) {
    return pick("regulation-and-guidance");
  }
  if (item.category === "fire-safety" || sectors.some((s) => BUILDING_SECTORS.includes(s))) {
    return pick("buildings-and-fire-safety");
  }
  return pick("workplace-inspection");
}
