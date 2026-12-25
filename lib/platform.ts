// Content for the Lion RMS platform page and homepage section.
//
// THE RULE: describe something as available only when a customer can use it
// today. Check before changing a claim or moving an item out of "planned".
//
//   - No public sign-up: Lion RMS sets up organisations and users.
//   - No guarantee of legal compliance or ISO certification.
//   - Screenshots and footage show demonstration data only.

export interface PlatformCapability {
  title: string;
  text: string;
  status: "available" | "optional";
}

export const PLATFORM_CAPABILITIES: readonly PlatformCapability[] = [
  {
    status: "available",
    title: "Manage multiple premises and sites",
    text: "Keep your sites, buildings and areas in one place, each with its own actions and records. We set up your organisation and sites with you.",
  },
  {
    status: "available",
    title: "Track health and safety and fire safety compliance",
    text: "Keep health and safety and fire safety inspections, checklists, findings and actions for each site, and see where attention is needed.",
  },
  {
    status: "available",
    title: "Risk assessments and inspection reports",
    text: "Complete dynamic, manual handling, lone working and screen equipment risk assessments, RAMS, inspections, audits, checklists and incident reports, and export them as PDF.",
  },
  {
    status: "available",
    title: "Assign and monitor corrective actions",
    text: "Raise actions from inspection findings, give each one an owner, priority and due date, and follow it through to completion.",
  },
  {
    status: "available",
    title: "Store certificates and compliance evidence",
    text: "Keep certificates, documents and photographs in an evidence library, and with the actions and inspections they belong to.",
  },
  {
    status: "available",
    title: "Outstanding actions and due dates",
    text: "See which actions are overdue or due soon, with in-platform alerts and a calendar of due dates.",
  },
  {
    status: "available",
    title: "Management dashboards and reports",
    text: "Administrators see a compliance overview across sites, including overdue items and a score based on corrective actions, with a PDF summary for management.",
  },
  {
    status: "available",
    title: "Users and responsibilities",
    text: "Administrators and users have different access. Each action has a named assignee. We set up new user accounts for you.",
  },
  {
    status: "optional",
    title: "Configurable inspection templates",
    text: "Structured inspections, for example for fire safety, general workplace, premises, warehouse or construction, set up for your organisation.",
  },
];

export const PLATFORM_AUDIENCES = [
  { title: "Small businesses", text: "One premises and a short list of things that must not be missed." },
  { title: "Multi-site organisations", text: "Property, facilities and operations teams who need to see every site together." },
  { title: "Large organisations", text: "Management who want one view of open actions and who owns them." },
  { title: "Different industries", text: "Offices, residential blocks, education, warehousing, construction and more." },
] as const;

export const PLATFORM_JOURNEY = [
  { title: "Manage your sites", text: "Add each premises, its buildings and areas." },
  { title: "Review compliance", text: "Check the dashboard for what needs attention." },
  { title: "Track actions", text: "Give findings an owner and a date, and follow them up." },
  { title: "Organise evidence", text: "Keep certificates and photographs where you can find them." },
  { title: "Ask Lion", text: "AI-assisted support, being introduced. Not yet generally available." },
] as const;

export const PLATFORM_SCREENSHOTS = [
  {
    src: "/img/platform/compliance-overview.png",
    width: 1388,
    height: 868,
    alt: "Lion RMS dashboard for a demonstration organisation: a compliance score, counts of open, overdue and high-priority actions, and the next critical deadline",
    caption: "The dashboard shows open and overdue actions, sites that need attention and the next critical deadline.",
  },
] as const;

export const PLATFORM_DEMO_NOTE =
  "Screenshots show the Lion RMS demonstration environment. The organisation, sites and records are fictional.";

export const PLATFORM_AI = {
  eyebrow: "Ask Lion \u00b7 being introduced",
  heading: "AI-powered compliance management, introduced with care",
  paragraphs: [
    "Ask Lion is our AI-assisted compliance support. It is designed to answer a question about one of your sites, using that site's compliance records and actions.",
    "It is not yet generally available. Ask us where it has reached when you request a demonstration.",
  ],
  does: [
    "Summarising what is outstanding at a site",
    "Pointing you to overdue and upcoming items",
  ],
  doesNot: [
    "Give legal or professional advice, or replace a competent person",
    "Read the contents of your documents or confirm a certificate is valid",
    "Change your records or take actions for you",
  ],
} as const;

export const PLATFORM_PLANNED = [
  {
    title: "Compliance register and renewal dates",
    text: "A register of recurring checks, such as fire alarms, electrical and gas, with last-done and next-due dates.",
  },
  {
    title: "International regulatory frameworks",
    text: "Configurations that reflect the requirements of other countries, for organisations working internationally.",
  },
  {
    title: "ISO management systems",
    text: "Support for organising evidence against management system standards such as ISO 45001, ISO 14001 and ISO 9001. The platform would not itself give you certification.",
  },
  {
    title: "Industry-specific compliance",
    text: "Configurations shaped around the duties, checks and records of particular industries.",
  },
] as const;

export const PLATFORM_FAQS = [
  {
    q: "Is Lion RMS health and safety compliance software or fire safety management software?",
    a: "Both. It is compliance management software used in the UK to keep health and safety and fire safety actions, records, evidence and due dates together.",
  },
  {
    q: "Does using the platform make us legally compliant or ISO certified?",
    a: "No. The platform helps you organise and track your responsibilities. It does not guarantee legal compliance or ISO certification, and your duties remain with you.",
  },
  {
    q: "Does the platform carry out our fire risk assessment?",
    a: "No. A fire risk assessment is carried out by a competent person. Our consultancy can do that, and the platform helps you follow up what comes out of it.",
  },
  {
    q: "Is AI included?",
    a: "Ask Lion, our AI-assisted compliance support, is being introduced and is not yet generally available.",
  },
  {
    q: "Can we sign up online?",
    a: "Not at present. Request a demonstration or register your interest and we will set things up with you.",
  },
];

export const PLATFORM_HOME = {
  eyebrow: "The Lion RMS Platform",
  heading: "Your risk, safety and compliance, managed in one place",
  body: "Lion RMS is a digital risk, safety and compliance management platform, for a single premises or many sites. Ask Lion, our AI-assisted support, is being introduced and is not yet generally available.",
  points: [
    "Multiple premises and sites",
    "Risk assessments and inspections",
    "Corrective actions",
    "Certificates and evidence",
    "Due dates and overdue items",
    "Dashboards and reports",
  ],
} as const;

export const PLATFORM_VIDEO = {
  title: "Introducing the Lion RMS platform",
  description:
    "A 50-second introduction to the Lion RMS platform for health and safety and fire safety compliance: sites, corrective actions, evidence and what is due next.",
  /* The date the video went live on this site: feeds the VideoObject and the video sitemap. */
  uploadDate: "2026-12-25",
  mp4: "/videos/platform-intro-v1-720p.mp4",
  poster: "/videos/platform-intro-v1-poster.jpg",
  captions: "/videos/platform-intro-v1.en-GB.vtt",
  durationSeconds: 50,
  disclosure: "Demonstration data only. The narration is a computer-generated voice.",
  transcript: [
    "This is the Lion RMS platform: risk, safety and compliance in one place.",
    "Keep every premises and site together, each with its own actions and records.",
    "Review compliance at a glance: what is overdue, and what is due next.",
    "Give every corrective action an owner and a due date, and follow it to completion.",
    "Store certificates, documents and photographs as evidence, ready when you need them.",
    "Ask Lion, our AI-assisted support, is being introduced. It is not yet generally available.",
    "Request a demonstration, or register your interest, at lionrms.uk.",
  ],
} as const;
