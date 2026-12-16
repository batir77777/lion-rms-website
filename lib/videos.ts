// ---------------------------------------------------------------------------
// Educational explainer videos.
//
// One registry, three consumers: the on-page section (components/VideoSection),
// the VideoObject JSON-LD (lib/content-jsonld.ts via the service page) and the
// video sitemap entry (app/sitemap.ts). Keeping them on one record means the
// title, description, duration and transcript cannot drift apart between what a
// reader sees and what search engines are told.
//
// The files live under /public/videos and are versioned by name (-v1). A
// changed video gets a new name, so the long cache lifetime set in
// next.config.mjs can never serve a stale one.
//
// THE FIRST VIDEO IS AI-ASSISTED. The footage is AI-generated illustrative
// footage and the narration is an AI voice. `aiDisclosure` is rendered beside
// the player and is deliberately not optional in the type: a video without the
// disclosure line cannot be added.
//
// PUBLICATION DATE: `uploadDate` is the one value to confirm when the page goes
// live. It is the date the video was first made available on this site.
// ---------------------------------------------------------------------------

export interface QuizQuestion {
  question: string;
  options: readonly string[];
  /** Index into `options`. */
  correct: number;
  whenCorrect: string;
  whenWrong: string;
}

export interface ExplainerVideo {
  id: string;
  title: string;
  /** Visible lead-in under the heading. */
  lead: string;
  /** Title and meta description of the video's own page in the Knowledge Centre. Unique to the video. */
  pageTitle: string;
  pageDescription: string;
  /** Used in JSON-LD and the video sitemap. */
  description: string;
  durationSeconds: number;
  /** ISO 8601 date or date-time. */
  uploadDate: string;
  mp4: string;
  mp4SizeLabel: string;
  captions: string;
  captionsSrt: string;
  poster: string;
  posterWidth: number;
  posterHeight: number;
  thumbnail: string;
  ogImage: string;
  transcript: readonly string[];
  onScreenText: string;
  visualDescription: string;
  aiDisclosure: string;
  quiz: readonly QuizQuestion[];
}

export const FRA_EXPLAINER: ExplainerVideo = {
  id: "what-happens-during-a-fire-risk-assessment",
  title: "What happens during a Fire Risk Assessment?",
  lead: "A 53-second overview of the four steps: prepare, inspect, record and review.",
  pageTitle: "What happens during a fire risk assessment? A 53-second video guide",
  pageDescription:
    "Watch a 53-second plain-English video guide to a fire risk assessment: preparing, inspecting, recording and reviewing. With subtitles, a transcript and a three-question knowledge check.",
  description:
    "A 53-second plain-English guide to the steps of a fire risk assessment: preparing, inspecting, recording and reviewing. Illustrative AI-generated footage and AI-generated narration. General information for England and Wales.",
  durationSeconds: 53,
  uploadDate: "2026-12-16",
  mp4: "/videos/fra-what-happens-v1-720p.mp4",
  mp4SizeLabel: "MP4, about 6.7 MB",
  captions: "/videos/fra-what-happens-v1.en-GB.vtt",
  captionsSrt: "/videos/fra-what-happens-v1.en-GB.srt",
  poster: "/videos/fra-what-happens-v1-poster-960.webp",
  posterWidth: 960,
  posterHeight: 540,
  thumbnail: "/videos/fra-what-happens-v1-thumbnail.jpg",
  ogImage: "/videos/fra-what-happens-v1-og-1200x630.jpg",
  transcript: [
    "A fire risk assessment reviews the fire risks in a building, and how well people are protected.",
    "It starts before the visit: how the building is used, who is in it, and any earlier assessments.",
    "On site, the assessor looks for what could start a fire, what could fuel it, and how it could spread.",
    "They consider who is at risk, including staff, visitors, and anyone who may need help to leave.",
    "Next, they check the protection in place: escape routes, fire doors, alarms, emergency lighting, and day-to-day management.",
    "Findings are recorded, with actions prioritised, so the responsible person knows where to start.",
    "The assessment is then reviewed regularly, and whenever something significant changes.",
    "Every building is different, so the assessment should be carried out by someone competent.",
  ],
  onScreenText:
    "Four steps are shown on screen (Prepare, Inspect, Record, Review) with short checklists, then the Lion RMS logo and website address.",
  visualDescription:
    "An assessor walks an office corridor with fire exit doors, looks at a storeroom, opens a timber fire door fitted with a door closer, and checks a ceiling smoke detector and a red manual call point while making notes on a tablet.",
  aiDisclosure:
    "Illustrative AI-generated footage and AI-generated narration. General information for England and Wales; not a substitute for a professional assessment.",
  quiz: [
    {
      question: "Who must make sure a fire risk assessment is carried out at a workplace in England and Wales?",
      options: [
        "The responsible person, such as an employer, owner or occupier who controls the premises",
        "The local fire and rescue service",
        "The occupier of the neighbouring unit",
      ],
      correct: 0,
      whenCorrect:
        "The responsible person must make sure a suitable and sufficient assessment is carried out. They can do it themselves if they have the expertise, or appoint someone competent. The fire and rescue service does not carry it out for them.",
      whenWrong:
        "The responsible person, such as an employer, owner or occupier who controls the premises, must make sure it is done. They can do it themselves if they have the expertise, or appoint someone competent.",
    },
    {
      question: "Which of these is part of a fire risk assessment?",
      options: [
        "Only checking that each fire extinguisher has been serviced",
        "Identifying what could start a fire, what could fuel it, and who could be at risk",
        "Lighting a test fire to see how the building responds",
      ],
      correct: 1,
      whenCorrect:
        "An assessment looks at hazards, the people who could be harmed, and whether the protection and management in place are adequate. It never involves starting a fire.",
      whenWrong:
        "An assessment identifies what could start a fire, what could fuel it, and who could be at risk, then judges whether the protection and management in place are adequate. Extinguishers are only one small part, and no fire is ever lit.",
    },
    {
      question: "When should a fire risk assessment be reviewed?",
      options: [
        "Only after a fire has happened",
        "Once, when the building first opens",
        "Regularly, and whenever something significant changes",
      ],
      correct: 2,
      whenCorrect:
        "The assessment should be kept under review, and revisited after significant changes such as a new layout, a change of use or a change in who uses the building.",
      whenWrong:
        "The assessment should be reviewed regularly and whenever something significant changes, such as a new layout, a change of use or a change in who uses the building.",
    },
  ],
};

/** Registry keyed by the id a service category names in `video`. */
export const EXPLAINER_VIDEOS: Record<string, ExplainerVideo> = {
  "fra-what-happens": FRA_EXPLAINER,
};

export function getExplainerVideo(key: string | undefined): ExplainerVideo | undefined {
  return key ? EXPLAINER_VIDEOS[key] : undefined;
}

// ---------------------------------------------------------------------------
// Video guides in the Knowledge Centre.
//
// Each video has its own watch page under /knowledge/videos, because Google
// treats a page whose main purpose is one video as a "watch page" and offers
// the richer video features only for those. The video also stays embedded on
// the service page it explains; the same video on both is allowed.
//
// This is deliberately NOT a seventh entry in KNOWLEDGE_SECTIONS: the six
// sections drive the hub counts, the "recently updated" panel, the footer, the
// section navigation and the search index, and all of those are asserted by
// tests. Video guides are linked from the hub instead.
// ---------------------------------------------------------------------------

export const VIDEO_GUIDES_PATH = "/knowledge/videos";

/** Every video guide, in editorial order. The id doubles as the URL slug. */
export function videoGuides(): ExplainerVideo[] {
  return Object.values(EXPLAINER_VIDEOS);
}

export function getVideoGuide(slug: string): ExplainerVideo | undefined {
  return videoGuides().find((v) => v.id === slug);
}

export function videoGuidePath(video: ExplainerVideo): string {
  return `${VIDEO_GUIDES_PATH}/${video.id}`;
}
