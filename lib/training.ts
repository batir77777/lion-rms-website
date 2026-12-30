// ---------------------------------------------------------------------------
// Training courses (IOSH Managing Safely® training section, December 2026).
//
// WHY THIS FILE EXISTS
//
// The site's existing training page (/services/health-safety-training) covers
// Lion RMS's own practical, non-accredited workplace sessions. IOSH Managing
// Safely® is a different kind of product: it is IOSH's course, delivered under
// an IOSH training licence, with content, assessment and certification set by
// IOSH. It therefore has its own section (/training) rather than a seventh
// card inside the existing page, and the two are kept visibly separate so that
// nobody reads a Lion RMS session as an IOSH course or the reverse.
//
// The section is data-driven. A further course is one more entry in
// TRAINING_COURSES; /training, the sitemap, the homepage card and the header
// menu all read from here. The course PAGE itself is hand-written, because a
// licensed course's wording is the thing most worth keeping under review.
//
// ---------------------------------------------------------------------------
// COPY RULES — read before editing any wording in this section.
//
// Source of truth. Statements about the IOSH course come from IOSH's own
// published material (the Managing Safely course page and fact sheet, the
// Training Provider Agreement and Training Provider Handbook), not from
// memory or from other providers' pages. Anything IOSH has not published is
// NOT stated on the site; it is listed in IOSH_OUTSTANDING below and agreed
// with the enquirer instead.
//
// Terminology.
//   - The course is "IOSH Managing Safely®" in full, or "Managing Safely®"
//     once the context is clear. Never "IOSH Managing Safely" without the
//     registered mark in running copy, and never an abbreviation ("IMS").
//   - The only approval term permitted by the Training Provider Agreement
//     (clause 2.5) is "IOSH Approved Centre". Never "accredited",
//     "IOSH-approved", "IOSH-certified", "approved provider" or "licensed
//     partner". The site's own training page is held to the same rule.
//   - IOSH's registered marks, its logo and the unique Approved Centre
//     logo are used only as IOSH supplies them (clauses 5.2 and 9.2). No
//     redrawn, recoloured or approximated IOSH logo, ever.
//   - No "IOSH" or course name in a domain name or e-mail address (clause 5.4).
//
// Not stated until confirmed with documents (see IOSH_OUTSTANDING): Lion
// RMS's delivery formats, course duration, dates, prices, venue, trainer
// details, and any approval or Approved Centre Number.
// ---------------------------------------------------------------------------

import { SITE_URL } from "@/lib/site";

export const TRAINING_PATH = "/training";

export interface TrainingCourse {
  /** URL segment under /training. A new course needs its own folder under app/training/. */
  slug: string;
  /** Full course name including the registered mark, as IOSH writes it. */
  title: string;
  /** Short label for menus and chips. */
  shortTitle: string;
  /** Who awards or sets the course. Shown so the index never blurs this. */
  setBy: string;
  /** One or two sentences for the /training index card and the homepage card. */
  summary: string;
  /** The page's own metadata. Written by hand, not derived. */
  metaTitle: string;
  metaDescription: string;
}

export const TRAINING_COURSES: readonly TrainingCourse[] = [
  {
    slug: "iosh-managing-safely",
    title: "IOSH Managing Safely®",
    shortTitle: "IOSH Managing Safely®",
    setBy: "IOSH course",
    summary:
      "IOSH Managing Safely® for managers, supervisors and team leaders in any sector. Enquire about in-house and group training for your organisation.",
    // The root layout appends " | Lion Risk Management Solutions".
    metaTitle: "IOSH Managing Safely® Training, Online & London",
    metaDescription:
      "IOSH Managing Safely® for managers: live tutor-led online across the UK, classroom and in-house in London and the Home Counties. Enquire about group courses.",
  },
  {
    slug: "online-courses",
    title: "Online training",
    shortTitle: "Online training",
    setBy: "Lion RMS courses",
    summary:
      "Short video lessons, a test and a certificate in fire safety, health and safety and Legionella awareness. Buy online for your staff, from £10 plus VAT a person.",
    metaTitle: "Online Fire, Health & Safety and Legionella Training",
    metaDescription:
      "Online awareness courses for offices, shops and similar workplaces: fire marshal, fire safety for all staff, health and safety basics, and Legionella.",
  },
];

export function getTrainingCourse(slug: string): TrainingCourse | undefined {
  return TRAINING_COURSES.find((c) => c.slug === slug);
}

export const trainingCoursePath = (slug: string) => `${TRAINING_PATH}/${slug}`;
export const trainingCourseUrl = (slug: string) => `${SITE_URL}${trainingCoursePath(slug)}`;

// ---------------------------------------------------------------------------
// IOSH Approved Centre branding.
//
// IOSH issues each approved provider a unique logo that carries the
// provider's Approved Centre Number (Training Provider Agreement, clause 5.2),
// and requires it on course and promotional material, including the website,
// in line with the Training Provider logo usage guidelines. The Handbook adds
// that it may appear only alongside the relevant IOSH course, never as a
// general endorsement of the company or its other services.
//
// IOSH supplied the logo and number on 14 December 2026 (training provider
// 4891). The file in public/img/iosh/ is a byte-identical copy of the PNG IOSH
// sent (tests/iosh-branding.test.mjs checks its SHA-256). If either value is
// ever removed the page renders NEITHER. Nothing here is a placeholder that could
// ship by accident: the component that displays them (IoshApprovedCentre)
// returns null unless both are present, and tests/iosh-branding.test.mjs fails
// the build if only one is set, if the logo is not under /img/iosh/, or if an
// IOSH-looking asset appears anywhere else in /public.
//
// TO ACTIVATE once IOSH has issued them:
//   1. Put the logo file IOSH supplied, unaltered, in public/img/iosh/.
//   2. Set `approvedCentreNumber` exactly as IOSH issued it.
//   3. Fill in `logo` (src, intrinsic width and height, alt text).
// Placement is already decided: the course page only (see
// app/training/iosh-managing-safely/page.tsx). It is NOT shown on the
// homepage card, the header, the footer or any consultancy page.
// ---------------------------------------------------------------------------

export interface IoshBranding {
  /** The unique Approved Centre Number exactly as IOSH issued it, or null. */
  approvedCentreNumber: string | null;
  /** The provider logo exactly as IOSH supplied it, or null. */
  logo: { src: string; width: number; height: number; alt: string } | null;
}

export const IOSH_BRANDING: IoshBranding = {
  approvedCentreNumber: "4891",
  logo: {
    src: "/img/iosh/4891-approved-training-provider.png",
    width: 416,
    height: 574,
    alt: "IOSH approved training provider 4891",
  },
};

/** True only when BOTH the number and the logo are present. */
export function hasIoshApprovedCentreBranding(b: IoshBranding = IOSH_BRANDING): boolean {
  return Boolean(b.approvedCentreNumber && b.logo);
}

// ---------------------------------------------------------------------------
// What is deliberately NOT on the page, and why. Not rendered anywhere; this
// is the record the implementation report and the next editor work from.
// ---------------------------------------------------------------------------

export const IOSH_OUTSTANDING: readonly string[] = [
  "Licence documentation: written confirmation from IOSH that Lion Risk Management Solutions Ltd is an approved training provider, and which courses it covers (Managing Safely only, or others).",
  "The unique Approved Centre Number and the IOSH-supplied provider logo (from IOSH's commercial admin team or logo@iosh.com).",
  "IOSH's 'Training Provider marketing and logo usage guidelines', for exact logo size, clear space and placement rules and any required wording beside the mark.",
  "Delivery formats Lion RMS will actually offer (in person at the client's premises, at a venue, online, hybrid) and where.",
  "Course duration and session pattern as Lion RMS will run it.",
  "Trainer name and qualifications, if the page is to name them.",
  "Dates, venue and group-size limits for any open courses, if offered.",
  "Pricing approach for in-house and group bookings (the page says 'on enquiry').",
  "IOSH's preferred registered-trademark acknowledgement wording, if it requires one.",
  "A live re-read of IOSH's own pages immediately before publication (the research copies were cached).",
];
