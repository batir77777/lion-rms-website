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

import { VIDEO_GUIDES_PATH } from "@/lib/knowledge-sections";
import { SERVICE_CATEGORIES } from "@/lib/site";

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
  /**
   * OPTIONAL. For a video whose service is NOT a SERVICE_CATEGORIES entry (the
   * Legionella page and the IOSH course page are bespoke routes). All three go
   * together: the route the video is embedded on, that page's title, and where
   * its enquiry button goes. When a service category names the video in
   * `video`, leave these out and the link is derived from the category.
   */
  servicePath?: string;
  serviceTitle?: string;
  serviceEnquiryHref?: string;
  /**
   * OPTIONAL. The line at the foot of the video's own page ("General
   * information for ... It is not a ..."). Absent: a neutral default.
   */
  watchNote?: string;
  /**
   * Optional. The line under the knowledge check. When absent the component's original wording is used
   * (England and Wales, not a fire risk assessment), which is what the first video relies on, so its output
   * is unchanged. Every later video sets its own, because its jurisdiction and its subject differ.
   */
  quizFootnote?: string;
  /**
   * OPTIONAL. The heading and sentence in the enquiry block under the quiz.
   * Absent: "Talk to us about your premises" and the building wording, which
   * is what the Fire Risk Assessment video has always shown.
   */
  enquiryHeading?: string;
  enquiryBody?: string;
  /** OPTIONAL. The main button's wording. Absent: the site-wide quotation label. */
  enquiryLabel?: string;
}

export const FRA_EXPLAINER: ExplainerVideo = {
  id: "what-happens-during-a-fire-risk-assessment",
  title: "What happens during a Fire Risk Assessment?",
  lead: "A 53-second overview of the four steps: prepare, inspect, record and review.",
  pageTitle: "What happens during a fire risk assessment? (Video)",
  pageDescription:
    "Watch a 53-second plain-English guide to a fire risk assessment: prepare, inspect, record, review. With subtitles, a transcript and a short quiz.",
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
  watchNote:
    "General information for England and Wales. It is not a fire risk assessment, and it cannot tell you what your own building needs.",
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

export const FS_WHAT_IS_EXPLAINER: ExplainerVideo = {
  id: "what-is-a-fire-strategy",
  title: "What is a Fire Strategy and why is it important?",
  lead: "A short overview of what a fire strategy is, what it covers and why it matters.",
  pageTitle: "What is a fire strategy? (Video)",
  pageDescription: "Watch a short plain-English guide to fire strategies: what they cover, how they are used and why they matter. With subtitles, a transcript and a short quiz.",
  description: "A short plain-English guide to what a fire strategy is, what it covers, the guidance it may follow, and why it matters when a building is designed, handed over and managed. Illustrative AI-generated footage and AI-generated narration. General information for England.",
  durationSeconds: 52, // final render 51.9 s
  uploadDate: "2026-12-17", // PROVISIONAL for the private preview. Set to the go-live date in the merge PR.
  mp4: "/videos/fs-what-is-v1-720p.mp4",
  mp4SizeLabel: "MP4, about 2.9 MB",
  captions: "/videos/fs-what-is-v1.en-GB.vtt",
  captionsSrt: "/videos/fs-what-is-v1.en-GB.srt",
  poster: "/videos/fs-what-is-v1-poster-960.webp",
  posterWidth: 960,
  posterHeight: 540,
  thumbnail: "/videos/fs-what-is-v1-thumbnail.jpg",
  ogImage: "/videos/fs-what-is-v1-og-1200x630.jpg",
  transcript: [
    "A fire strategy explains how a building is designed and managed to keep people safe if there is a fire.",
    "It sets out how people escape, how fire is detected and warned of, how the structure is protected, and how the fire and rescue service gets access.",
    "It may follow Approved Document B, a British Standard such as BS 9999, or a fire engineering approach for more complex buildings.",
    "A strategy is usually developed during design, and revisited when the building, or how it is used, changes.",
    "When certain building work is completed, fire safety information must be handed to the responsible person.",
    "It helps those who manage the building understand the original design.",
    "Every building is different, so a fire strategy should be prepared by someone competent.",
  ],
  onScreenText: "Four steps are shown on screen (Purpose, Contents, Guidance, Handover) with short checklists, then the Lion RMS logo and website address.",
  visualDescription: "Exterior of a modern mid-rise mixed-use building at dusk with a glazed facade (illustrative AI-generated footage at the opening and close), four step cards (Purpose, Contents, Guidance, Handover) and the Lion RMS end card.",
  aiDisclosure: "Illustrative AI-generated footage and AI-generated narration. General information for England; not a substitute for professional advice.",
  watchNote:
    "General information for England. It is not a fire strategy, and it cannot tell you what your own building needs.",
  quizFootnote:
    "General information for England. Different legislation applies in Wales, Scotland and Northern Ireland. This is not a fire strategy and is not advice on any particular building.",
  quiz: [
    {
      question: "What is a fire strategy?",
      options: [
        "A list of the fire extinguishers in a building",
        "A document explaining how a building is designed and managed to protect people from fire",
        "The fire and rescue service's plan for attending an incident"
      ],
      correct: 1,
      whenCorrect: "A fire strategy sets out the thinking behind a building's fire precautions: how people escape, how fire is detected, how the structure is protected and how the fire and rescue service gets access.",
      whenWrong: "A fire strategy explains how a building is designed and managed to protect people from fire. It is not an equipment list, and it is not the fire and rescue service's own plan for attending incidents.",
    },
    {
      question: "Which of these would normally be covered in a fire strategy?",
      options: [
        "The building's insurance premium",
        "The staff holiday rota",
        "How people escape and how the structure is protected"
      ],
      correct: 2,
      whenCorrect: "A fire strategy covers matters such as escape, detection and warning, protection of the structure and access for the fire and rescue service.",
      whenWrong: "A fire strategy covers matters such as escape, detection and warning, protection of the structure and access for the fire and rescue service. Insurance premiums and staff rotas are not part of it.",
    },
    {
      question: "Who must be given fire safety information when certain building work is completed?",
      options: [
        "The responsible person",
        "Only the neighbouring property owner",
        "Nobody, because it is optional"
      ],
      correct: 0,
      whenCorrect: "Regulation 38 of the Building Regulations 2010 requires the person carrying out certain building work to give fire safety information to the responsible person, so the building can be operated and maintained with reasonable safety.",
      whenWrong: "Under Regulation 38 of the Building Regulations 2010, the person carrying out certain building work must give fire safety information to the responsible person. It is not optional, and it is not for a neighbour.",
    },
  ],
};

export const HS_WHAT_HAPPENS_EXPLAINER: ExplainerVideo = {
  id: "what-happens-during-a-health-and-safety-assessment",
  title: "What happens during a Health and Safety Assessment?",
  lead: "A short overview of the four stages: prepare, observe, record and review.",
  pageTitle: "What happens in a health and safety assessment? (Video)",
  pageDescription: "Watch a short plain-English guide to a workplace health and safety assessment: prepare, observe, record, review. With subtitles, a transcript and a short quiz.",
  description: "A short plain-English guide to the stages of a workplace health and safety assessment: preparing, observing the workplace, recording significant findings and reviewing. Illustrative AI-generated footage and AI-generated narration. General information for Great Britain.",
  durationSeconds: 51, // final render 50.9 s
  uploadDate: "2026-12-17", // PROVISIONAL for the private preview. Set to the go-live date in the merge PR.
  mp4: "/videos/hs-what-happens-v1-720p.mp4",
  mp4SizeLabel: "MP4, about 3.4 MB",
  captions: "/videos/hs-what-happens-v1.en-GB.vtt",
  captionsSrt: "/videos/hs-what-happens-v1.en-GB.srt",
  poster: "/videos/hs-what-happens-v1-poster-960.webp",
  posterWidth: 960,
  posterHeight: 540,
  thumbnail: "/videos/hs-what-happens-v1-thumbnail.jpg",
  ogImage: "/videos/hs-what-happens-v1-og-1200x630.jpg",
  transcript: [
    "A health and safety assessment looks at how well work is being managed, and whether people could be harmed.",
    "It starts with preparation: what the organisation does, who works there, and any existing assessments.",
    "On site, the assessor observes the workplace and talks to the people who work there, looking for hazards.",
    "They consider who could be harmed and how, including employees, visitors and contractors.",
    "Then they look at the controls already in place, and whether further action is needed.",
    "Significant findings are recorded, with priorities, and employers with five or more employees must keep that record.",
    "The assessment is reviewed when things change, such as new equipment or processes, or after an accident.",
    "Every workplace is different, so the assessment should be carried out by someone competent.",
  ],
  onScreenText: "Four steps are shown on screen (Prepare, Observe, Record, Review) with short checklists, then the Lion RMS logo and website address.",
  visualDescription: "A consultant in a high-visibility vest walking a marked pedestrian route through a light manufacturing workshop with a tablet (illustrative AI-generated footage at the opening and close), four step cards (Prepare, Observe, Record, Review) and the Lion RMS end card.",
  aiDisclosure: "Illustrative AI-generated footage and AI-generated narration. General information for Great Britain; not a substitute for a professional assessment.",
  watchNote:
    "General information for Great Britain. It is not a health and safety assessment, and it cannot tell you what your own workplace needs.",
  quizFootnote:
    "General information for Great Britain. Northern Ireland has its own legislation. This is not a health and safety assessment and is not advice on any particular workplace.",
  enquiryHeading: "Talk to us about your workplace",
  enquiryBody:
    "Tell us about the workplace and what you need. Every workplace is different, so the scope depends on your activities and your workforce.",
  quiz: [
    {
      question: "Which of these is part of a health and safety assessment?",
      options: [
        "Checking only staff timekeeping",
        "Buying new safety signs without looking at the work",
        "Identifying hazards, who could be harmed and how, and the controls in place"
      ],
      correct: 2,
      whenCorrect: "An assessment identifies hazards, who could be harmed and how, and whether the controls in place are enough.",
      whenWrong: "An assessment identifies hazards, who could be harmed and how, and whether the controls in place are enough. It is about the work and the workplace, not timekeeping or buying signs.",
    },
    {
      question: "Employers with how many employees must record the significant findings of their risk assessment?",
      options: [
        "Five or more",
        "Fifty or more",
        "Only those in high-risk industries"
      ],
      correct: 0,
      whenCorrect: "HSE states that employers with five or more employees must record the significant findings of their risk assessment.",
      whenWrong: "HSE states that employers with five or more employees must record the significant findings of their risk assessment. It is not limited to high-risk industries.",
    },
    {
      question: "When should a risk assessment be reviewed?",
      options: [
        "Only when an inspector asks",
        "Regularly, and when something changes, such as new equipment or after an accident",
        "Never, once it has been written"
      ],
      correct: 1,
      whenCorrect: "HSE advises reviewing the assessment regularly, and when changes at work could lead to new risks or when there have been accidents or near misses.",
      whenWrong: "HSE advises reviewing the assessment regularly, and when changes at work could lead to new risks or when there have been accidents or near misses. It should not wait for an inspector.",
    },
  ],
};

export const CONSTRUCTION_INSPECTION_EXPLAINER: ExplainerVideo = {
  id: "what-happens-during-a-construction-site-safety-inspection",
  title: "What happens during a Construction Site Safety Inspection?",
  lead: "A short overview of the four stages: prepare, walk the site, record and follow up.",
  pageTitle: "Construction site safety inspection explained (Video)",
  pageDescription: "A short plain-English guide to a construction site safety inspection: prepare, walk, record, follow up. With subtitles, a transcript and a quiz.",
  description: "A short plain-English guide to a construction site safety inspection: reviewing the construction phase plan, walking the site, recording prioritised findings and following up actions. Illustrative AI-generated footage and AI-generated narration. General information for Great Britain.",
  durationSeconds: 52, // final render 51.8 s
  uploadDate: "2026-12-17", // PROVISIONAL for the private preview. Set to the go-live date in the merge PR.
  mp4: "/videos/construction-inspection-v1-720p.mp4",
  mp4SizeLabel: "MP4, about 3.4 MB",
  captions: "/videos/construction-inspection-v1.en-GB.vtt",
  captionsSrt: "/videos/construction-inspection-v1.en-GB.srt",
  poster: "/videos/construction-inspection-v1-poster-960.webp",
  posterWidth: 960,
  posterHeight: 540,
  thumbnail: "/videos/construction-inspection-v1-thumbnail.jpg",
  ogImage: "/videos/construction-inspection-v1-og-1200x630.jpg",
  transcript: [
    "A construction site safety inspection looks at how health and safety is being managed on a live site.",
    "It starts with the paperwork: the construction phase plan, risk assessments and method statements for the work under way.",
    "On site, the inspector walks the project, looking at access, welfare, housekeeping and work at height.",
    "They look at whether excavations, scaffolds and lifting equipment are inspected when they should be, with records kept.",
    "They watch how work is carried out: whether the plan is followed and the right protective equipment is used.",
    "Findings are recorded with priorities, so urgent hazards are dealt with first and actions can be tracked to completion.",
    "Anything urgent should be raised with site management straight away.",
    "Every site is different, so inspections should be carried out by someone competent.",
  ],
  onScreenText: "Four steps are shown on screen (Prepare, Walk, Record, Follow up) with short checklists, then the Lion RMS logo and website address.",
  visualDescription: "An inspector in orange high-visibility clothing, hard hat and safety glasses walking a construction site with scaffolding, holding a clipboard (illustrative AI-generated footage at the opening and close), four step cards (Prepare, Walk, Record, Follow up) and the Lion RMS end card.",
  aiDisclosure: "Illustrative AI-generated footage and AI-generated narration. General information for Great Britain; not a substitute for a professional assessment.",
  watchNote:
    "General information for Great Britain. It is not a site inspection, and it cannot tell you what your own site needs.",
  quizFootnote:
    "General information for Great Britain. Northern Ireland has its own legislation. This is not a site inspection and is not advice on any particular site.",
  enquiryHeading: "Talk to us about your site",
  enquiryBody:
    "Tell us about the project and what you need. Every site is different, so the scope depends on the work under way.",
  quiz: [
    {
      question: "Which document describes how health and safety will be managed during the construction phase of a project?",
      options: [
        "The construction phase plan",
        "The planning permission",
        "The building's fire strategy"
      ],
      correct: 0,
      whenCorrect: "Under CDM 2015, the principal contractor (or the sole contractor) prepares the construction phase plan and keeps it updated throughout the project.",
      whenWrong: "Under CDM 2015, the principal contractor (or the sole contractor) prepares the construction phase plan and keeps it updated. Planning permission and a fire strategy serve different purposes.",
    },
    {
      question: "Which of these is typically looked at during a construction site safety inspection?",
      options: [
        "Only the quality of the finished decoration",
        "Access, welfare, housekeeping and work at height, and whether the plan is being followed",
        "The client's company accounts"
      ],
      correct: 1,
      whenCorrect: "A site inspection looks at how health and safety is being managed on the site, including access, welfare, housekeeping, work at height and whether the plan is followed.",
      whenWrong: "A site inspection looks at how health and safety is being managed on the site, including access, welfare, housekeeping, work at height and whether the plan is followed. It is not about decoration or accounts.",
    },
    {
      question: "What should happen to a serious hazard found during an inspection?",
      options: [
        "It is left until the next monthly report",
        "It is ignored if the work is nearly finished",
        "It is raised with site management straight away and tracked until it is closed"
      ],
      correct: 2,
      whenCorrect: "Serious hazards need prompt attention. They are raised with site management straight away and the action is tracked until it is closed.",
      whenWrong: "Serious hazards need prompt attention. They are raised with site management straight away and the action is tracked until it is closed. They should never be left to wait.",
    },
  ],
};

export const LEGIONELLA_WHAT_IS_EXPLAINER: ExplainerVideo = {
  id: "what-is-a-legionella-risk-assessment",
  title: "What is a Legionella Risk Assessment?",
  lead: "A short overview of what a legionella risk assessment looks at and why it matters.",
  pageTitle: "What is a legionella risk assessment? (Video)",
  pageDescription: "A short plain-English guide to legionella risk assessments: what they look at, who is responsible and when to review. With subtitles, a transcript and a quiz.",
  description: "A short plain-English guide to a legionella risk assessment of hot and cold water systems: what it looks at, what it recommends, who is responsible and when to review it. Illustrative AI-generated footage and AI-generated narration. General information for Great Britain.",
  durationSeconds: 54, // final render 53.6 s
  uploadDate: "2026-12-17", // PROVISIONAL for the private preview. Set to the go-live date in the merge PR.
  mp4: "/videos/legionella-what-is-v1-720p.mp4",
  mp4SizeLabel: "MP4, about 5.4 MB",
  captions: "/videos/legionella-what-is-v1.en-GB.vtt",
  captionsSrt: "/videos/legionella-what-is-v1.en-GB.srt",
  poster: "/videos/legionella-what-is-v1-poster-960.webp",
  posterWidth: 960,
  posterHeight: 540,
  thumbnail: "/videos/legionella-what-is-v1-thumbnail.jpg",
  ogImage: "/videos/legionella-what-is-v1-og-1200x630.jpg",
  transcript: [
    "Legionella bacteria can grow in water systems, and can cause Legionnaires' disease, a serious form of pneumonia.",
    "A legionella risk assessment looks at a building's hot and cold water systems, and how likely it is that bacteria could grow.",
    "The assessor looks at how water is stored, heated and used, and where it might stand still or be kept warm.",
    "It recommends practical control measures, such as keeping hot water hot, cold water cold, and water moving.",
    "The duty to assess and control the risk falls on the person responsible for the premises, including landlords.",
    "HSE's Approved Code of Practice, L8, and guidance, HSG274, set out what is expected.",
    "The assessment should be reviewed regularly, and if there is reason to think it is no longer valid.",
    "It should be carried out by a competent person.",
  ],
  onScreenText: "Four steps are shown on screen (Identify, Assess, Control, Review) with short checklists, then the Lion RMS logo and website address, with the line 'Legionella risk assessment and advice only'.",
  visualDescription: "A plant room with a stainless steel hot water cylinder, lagged pipework, valves and a pressure gauge (illustrative AI-generated footage at the opening, middle and close), four step cards (Identify, Assess, Control, Review) and the Lion RMS end card.",
  aiDisclosure: "Illustrative AI-generated footage and AI-generated narration. General information for Great Britain; not a substitute for a professional assessment.",
  servicePath: "/services/legionella-risk-assessment",
  serviceTitle: "Legionella Risk Assessment",
  serviceEnquiryHref: "/contact?service=legionella-risk-assessment",
  watchNote:
    "General information for Great Britain. It is not a legionella risk assessment, and it cannot tell you what your own water systems need.",
  quizFootnote:
    "General information for Great Britain. Northern Ireland has its own legislation. This is not a Legionella risk assessment and is not advice on any particular water system.",
  enquiryHeading: "Talk to us about your water systems",
  enquiryBody:
    "Tell us about the property or premises and its water system, and we will confirm what the assessment involves.",
  quiz: [
    {
      question: "What can grow in poorly managed water systems and cause Legionnaires' disease?",
      options: [
        "Asbestos fibres",
        "Legionella bacteria",
        "Carbon monoxide"
      ],
      correct: 1,
      whenCorrect: "Legionella bacteria can grow in water systems and can cause Legionnaires' disease, a potentially fatal form of pneumonia.",
      whenWrong: "Legionella bacteria can grow in water systems and can cause Legionnaires' disease, a potentially fatal form of pneumonia. Asbestos and carbon monoxide are different hazards.",
    },
    {
      question: "Who has the duty to assess and control the risk from legionella in premises?",
      options: [
        "Only the local council",
        "Only the water company",
        "The person responsible for the premises, including landlords of residential property"
      ],
      correct: 2,
      whenCorrect: "HSE states that the duty applies to those responsible for premises, and that it includes landlords of residential accommodation.",
      whenWrong: "HSE states that the duty applies to those responsible for the premises, and that it includes landlords of residential accommodation.",
    },
    {
      question: "Which of these is a typical control measure for a hot and cold water system?",
      options: [
        "Keeping hot water hot, cold water cold, and water moving",
        "Painting the pipework a bright colour",
        "Switching off the building's fire alarm"
      ],
      correct: 0,
      whenCorrect: "Temperature control and keeping water moving are the key principles HSE describes for domestic hot and cold water systems.",
      whenWrong: "Temperature control and keeping water moving are the key principles HSE describes for domestic hot and cold water systems. Appearance and unrelated systems make no difference.",
    },
  ],
};

export const IOSH_MANAGING_SAFELY_EXPLAINER: ExplainerVideo = {
  id: "what-is-iosh-managing-safely",
  title: "What is IOSH Managing Safely® and who is it for?",
  lead: "A short overview of who the course is for, what it covers and how it is assessed.",
  pageTitle: "What is IOSH Managing Safely®? (Video)",
  pageDescription: "A short plain-English guide to IOSH Managing Safely®: who it is for, what it covers, its length and assessment. With subtitles, a transcript and a quiz.",
  description: "A short plain-English guide to IOSH Managing Safely®: who the course is for, the six areas it covers, its length and how delegates are assessed. Illustrative AI-generated footage and AI-generated narration. General information about the course.",
  durationSeconds: 49, // final render 48.6 s
  uploadDate: "2026-12-17", // PROVISIONAL for the private preview. Set to the go-live date in the merge PR.
  mp4: "/videos/managing-safely-v1-720p.mp4",
  mp4SizeLabel: "MP4, about 3.5 MB",
  captions: "/videos/managing-safely-v1.en-GB.vtt",
  captionsSrt: "/videos/managing-safely-v1.en-GB.srt",
  poster: "/videos/managing-safely-v1-poster-960.webp",
  posterWidth: 960,
  posterHeight: 540,
  thumbnail: "/videos/managing-safely-v1-thumbnail.jpg",
  ogImage: "/videos/managing-safely-v1-og-1200x630.jpg",
  transcript: [
    "IOSH Managing Safely® is a health and safety course for people who run teams.",
    "It is designed for line managers, team leaders and supervisors, in any sector and any size of organisation.",
    "No previous health and safety experience is needed.",
    "It is for people who direct day-to-day work, not only for safety specialists.",
    "The course covers six areas: assessing risks, controlling risks, understanding responsibilities, understanding hazards, investigating incidents, and measuring performance.",
    "The full course is the equivalent of three days.",
    "Delegates attend all sessions and pass an end-of-course assessment.",
    "The aim is a working understanding of health and safety in the work you manage.",
    "IOSH sets the course content, assessment and certificate.",
  ],
  onScreenText: "Four steps are shown on screen (Who for, Covers, Length, Assessed) with short checklists, then the Lion RMS logo, the line 'IOSH Managing Safely® is an IOSH course' and the website address.",
  visualDescription: "A training room with a facilitator at a flipchart and four delegates in high-visibility clothing around a table (illustrative AI-generated footage at the opening and close), four step cards (Who for, Covers, Length, Assessed) and the Lion RMS end card.",
  aiDisclosure: "Illustrative AI-generated footage and AI-generated narration. General information about the course. IOSH Managing Safely® is an IOSH course; IOSH sets its content, assessment and certification.",
  servicePath: "/training/iosh-managing-safely",
  serviceTitle: "IOSH Managing Safely®",
  serviceEnquiryHref: "/contact?service=iosh-managing-safely",
  watchNote:
    "General information about the course. IOSH Managing Safely® is an IOSH course; IOSH sets its content, assessment and certification.",
  quizFootnote:
    "General information about the course. IOSH Managing Safely® is an IOSH course; IOSH sets its content, assessment and certification.",
  enquiryHeading: "Talk to us about training for your team",
  enquiryBody:
    "Tell us how many people need to attend and where they are based. We confirm the format, dates and price with you directly.",
  quiz: [
    {
      question: "Who is IOSH Managing Safely® designed for?",
      options: [
        "Only qualified health and safety professionals",
        "Only people who work in construction",
        "Line managers, team leaders and supervisors"
      ],
      correct: 2,
      whenCorrect: "IOSH designed Managing Safely® for line managers, team leaders and supervisors in any sector and any size of organisation.",
      whenWrong: "IOSH designed Managing Safely® for line managers, team leaders and supervisors in any sector and any size of organisation. It is not limited to safety professionals or to one industry.",
    },
    {
      question: "Which of these is one of the areas the course covers?",
      options: [
        "Investigating incidents",
        "Designing fire alarm systems",
        "Preparing company accounts"
      ],
      correct: 0,
      whenCorrect: "IOSH sets the course around six areas: assessing risks, controlling risks, understanding responsibilities, understanding hazards, investigating incidents and measuring performance.",
      whenWrong: "IOSH sets the course around six areas: assessing risks, controlling risks, understanding responsibilities, understanding hazards, investigating incidents and measuring performance.",
    },
    {
      question: "What must delegates do to complete the course?",
      options: [
        "Hold a health and safety degree",
        "Attend all sessions and pass the end-of-course assessment",
        "Have at least two years of health and safety experience"
      ],
      correct: 1,
      whenCorrect: "IOSH requires delegates to attend all sessions and to pass the end-of-course assessment. No previous health and safety experience is needed.",
      whenWrong: "IOSH requires delegates to attend all sessions and to pass the end-of-course assessment. No degree or previous health and safety experience is needed.",
    },
  ],
};

/*
 * The Lion RMS Compliance Platform video. Its page is /compliance-platform, a
 * bespoke route, so the record names it (servicePath). The platform page embeds
 * the player in its own section, without the quiz; the watch page has both.
 * Say only what customers can use today: the platform is available, Ask Lion is not yet.
 */
export const PLATFORM_EXPLAINER: ExplainerVideo = {
  id: "how-does-the-lion-rms-compliance-platform-work",
  title: "How does the Lion RMS Compliance Platform work?",
  lead: "A 56-second overview of the four steps: organise, inspect, act and evidence.",
  pageTitle: "How does the Lion RMS Compliance Platform work? (Video)",
  pageDescription:
    "Watch a 56-second guide to the Lion RMS Compliance Platform: organise, inspect, act and evidence. With subtitles, a transcript and a short quiz.",
  description:
    "A 56-second guide to the Lion RMS Compliance Platform: sites, inspections and audits, corrective actions, evidence, and a dashboard of what is overdue and due next. Illustrative AI-generated footage and computer-generated narration. Demonstration data only.",
  durationSeconds: 56, // final render 56.2 s
  uploadDate: "2026-12-25", // Set to the go-live date in the merge PR.
  mp4: "/videos/platform-how-it-works-v2-720p.mp4",
  mp4SizeLabel: "MP4, about 6.4 MB",
  captions: "/videos/platform-how-it-works-v2.en-GB.vtt",
  captionsSrt: "/videos/platform-how-it-works-v2.en-GB.srt",
  poster: "/videos/platform-how-it-works-v2-poster-960.webp",
  posterWidth: 960,
  posterHeight: 540,
  thumbnail: "/videos/platform-how-it-works-v2-thumbnail.jpg",
  ogImage: "/videos/platform-how-it-works-v2-og-1200x630.jpg",
  transcript: [
    "How do you keep health, safety and fire compliance under control, across one building or many?",
    "Start with your sites. Each one has its own assessments, actions and records.",
    "Carry out inspections and audits, and record what you find.",
    "Give every action an owner, a priority and a due date, then follow it to completion.",
    "Keep certificates, documents and photographs together.",
    "See what is overdue, and what is due next.",
    "The Lion RMS Compliance Platform is ready now, as part of the service we provide to our clients. Ask Lion, our AI-assisted support, is coming next.",
    "To see the platform working, request a demonstration at lionrms.uk.",
  ],
  onScreenText:
    "Four steps are shown on screen (Organise, Inspect, Act, Evidence) with short checklists, then the platform dashboard, a card saying the platform is ready now, as part of the service provided to clients, and Ask Lion is coming next, and the Lion RMS logo and website address.",
  visualDescription:
    "A person in a high-visibility vest walks through a workshop with a tablet (illustrative AI-generated footage at the opening), four step cards (Organise, Inspect, Act, Evidence), a picture of the platform dashboard with demonstration data, and the Lion RMS end card.",
  aiDisclosure:
    "Illustrative AI-generated footage and computer-generated narration. The dashboard shows demonstration data only.",
  servicePath: "/compliance-platform",
  serviceTitle: "Lion RMS Compliance Platform",
  serviceEnquiryHref: "/contact?service=platform-demo",
  watchNote:
    "General information about the Lion RMS Compliance Platform, which is ready now as part of the service we provide to our clients. Ask Lion is coming next and is not yet generally available.",
  quizFootnote:
    "General information about the Lion RMS Compliance Platform. Using software does not replace a competent person's judgement.",
  enquiryHeading: "See the platform working",
  enquiryBody:
    "Tell us about your organisation and your sites, and we will arrange a demonstration. There is no public sign-up.",
  enquiryLabel: "Request a Demonstration",
  quiz: [
    {
      question: "What can each corrective action be given on the platform?",
      options: [
        "Only a title",
        "An owner, a priority and a due date",
        "A fixed cost",
      ],
      correct: 1,
      whenCorrect: "Each action can have an owner, a priority and a due date, so it is clear who is doing what, and by when.",
      whenWrong: "Each action can have an owner, a priority and a due date, so it is clear who is doing what, and by when.",
    },
    {
      question: "Which of these can be kept together as evidence?",
      options: [
        "Certificates, documents and photographs",
        "Only paper files",
        "Only photographs",
      ],
      correct: 0,
      whenCorrect: "Certificates, documents and photographs can be kept together, so evidence is easier to find when it is needed.",
      whenWrong: "Certificates, documents and photographs can all be kept together, so evidence is easier to find when it is needed.",
    },
    {
      question: "How can you see the platform working?",
      options: [
        "Create a public account online",
        "Wait for a public launch event",
        "Request a demonstration from Lion RMS",
      ],
      correct: 2,
      whenCorrect: "There is no public sign-up. Request a demonstration and we will arrange it with you.",
      whenWrong: "There is no public sign-up. The way to see the platform is to request a demonstration, which we arrange with you.",
    },
  ],
};

/** Registry keyed by the id a service category names in `video`. */
export const EXPLAINER_VIDEOS: Record<string, ExplainerVideo> = {
  "fra-what-happens": FRA_EXPLAINER,
  "fs-what-is": FS_WHAT_IS_EXPLAINER,
  "hs-what-happens": HS_WHAT_HAPPENS_EXPLAINER,
  "construction-inspection": CONSTRUCTION_INSPECTION_EXPLAINER,
  "legionella-what-is": LEGIONELLA_WHAT_IS_EXPLAINER,
  "iosh-managing-safely": IOSH_MANAGING_SAFELY_EXPLAINER,
  "platform-how-it-works": PLATFORM_EXPLAINER,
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
// Video guides are a Knowledge Centre destination (section navigation, footer
// and search) but not one of the six content sections: see
// lib/knowledge-sections.ts for why.
// ---------------------------------------------------------------------------

export { VIDEO_GUIDES_PATH };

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

/** Newest first (by upload date, then registry order), for the hub panel. */
export function latestVideoGuides(limit: number): ExplainerVideo[] {
  return videoGuides()
    .map((video, order) => ({ video, order }))
    .sort((a, b) => (b.video.uploadDate > a.video.uploadDate ? 1 : b.video.uploadDate < a.video.uploadDate ? -1 : a.order - b.order))
    .slice(0, limit)
    .map((x) => x.video);
}

/**
 * The service a video explains, found from the category that names it in
 * `video`, or from `servicePath` and `serviceTitle` for a bespoke page. Derived
 * rather than stored where it can be, so a video and its service page cannot
 * disagree about the relationship. Undefined for a video no service names.
 */
export function videoService(video: ExplainerVideo): { title: string; href: string; enquiryHref: string } | undefined {
  const key = Object.keys(EXPLAINER_VIDEOS).find((k) => EXPLAINER_VIDEOS[k] === video);
  const category = SERVICE_CATEGORIES.find((c) => c.video === key);
  if (category) return { title: category.title, href: `/services/${category.slug}`, enquiryHref: category.ctaHref ?? "/contact" };
  // A bespoke page (Legionella, the IOSH course) is not a category: it names itself on the video.
  if (video.servicePath && video.serviceTitle) {
    return { title: video.serviceTitle, href: video.servicePath, enquiryHref: video.serviceEnquiryHref ?? "/contact" };
  }
  return undefined;
}

// ---------------------------------------------------------------------------
// ADDING THE NEXT VIDEO (the five further service videos follow this).
//
//  1. Put the files in /public/videos, named <short-name>-v1-...: the 720p MP4,
//     the en-GB VTT and SRT captions, a 960x540 WebP poster, a JPG thumbnail
//     and a 1200x630 OG image. A revised cut gets -v2, never an overwrite
//     (the files are served with a one-year immutable cache).
//  2. Add one ExplainerVideo record above and register it in EXPLAINER_VIDEOS.
//     The registry key is the value the service category will name.
//  3. In lib/site.ts set `video: "<registry key>"` on the ONE service category
//     it explains. (A video for a bespoke page that is not a category, such as
//     the Legionella page or the IOSH course page, sets `servicePath`,
//     `serviceTitle` and `serviceEnquiryHref` on its own record instead, and the
//     page embeds <VideoSection> itself: see app/services/legionella-risk-assessment.) Nothing else needs wiring: the service-page embed, the
//     watch page, the index card, the hub panel, the section navigation, the
//     video sitemap entry, the VideoObject JSON-LD and the search index are all
//     generated from the registry.
//  4. Run the build and `npm test`. tests/video-registry.test.mjs checks every
//     registered video (assets present, captions valid and inside the running
//     time, transcript and quiz complete, unique id/title/description, a
//     service that names it, a built watch page, one sitemap entry).
//  5. The registry-wide hash changes (page-dates) come from a real-font CI run,
//     as for any page.
//
// Publication: a video goes live only when its PR is merged. Set `uploadDate`
// to the go-live date in that PR; it feeds the sitemap `publication_date` and
// the VideoObject.
// ---------------------------------------------------------------------------
