/*
 * What a visitor can do after taking a free template.
 *
 * Most search traffic to Lion RMS lands on the free record templates
 * (weekly fire alarm test, fire drill record, inspection checklist) and leaves
 * after downloading. This data drives a short "what a record cannot tell you"
 * panel under the download buttons. It is DATA, not prose scattered through the
 * page, so it can be reviewed in one place.
 *
 * Copy rules (same as the rest of the site):
 *   - state only what the linked page itself states;
 *   - no price, turnaround, accreditation, insurance or "free" claims beyond the
 *     existing Free Compliance Self-Check;
 *   - no tracking: links are plain internal links. The only parameters are the
 *     utm_* fields the contact form already carries (no personal data), and a
 *     `service` preset that merely pre-selects the enquiry form's drop-down.
 *
 * Every href must be a real built route; tests/download-next-steps.test.mjs
 * asserts that, and that every download has an entry.
 */

export interface NextStep {
  title: string;
  text: string;
  href: string;
  cta: string;
}

export interface DownloadNextSteps {
  heading: string;
  lead: string;
  steps: NextStep[];
  /** Contact-form preset for the panel's enquiry link (must exist in ContactForm). */
  enquiryService: "fire-risk-assessment" | "legionella-risk-assessment" | "iosh-managing-safely" | "training";
  enquiryLabel: string;
  /** Which starting price to show under the panel (lib/prices.ts). */
  priceId: "fire" | "health-safety" | "legionella";
}

const FRA: NextStep = {
  title: "Is there a current fire risk assessment behind these records?",
  text:
    "Testing and drill records show what was done. The Fire Safety Order requires the responsible person to carry out and keep up to date a suitable and sufficient fire risk assessment, which is what the records support.",
  href: "/services/fire-safety#fire-risk-assessments",
  cta: "Fire risk assessments",
};

// Added 16 December 2026: the fire-record downloads now also point to the
// Fire Safety Consultancy page, which describes the advice that follows an
// assessment. The wording restates that page and nothing more.
const CONSULT: NextStep = {
  title: "Questions about your duties or the actions?",
  text: "Advice for landlords, duty holders and Responsible Persons on fire safety management, with training for staff and fire marshals.",
  href: "/services/fire-safety-consultancy",
  cta: "Fire safety consultancy",
};

const FIRE_TRAINING: NextStep = {
  title: "Do your fire marshals know what to do?",
  text: "Online awareness training for fire marshals and wardens in all kinds of workplaces, with a test and a certificate.",
  href: "/training/online-courses/fire-marshal-training",
  cta: "Fire marshal training online",
};

const CHECK: NextStep = {
  title: "Not sure where you stand?",
  text: "Ten yes/no questions on your fire safety and health & safety duties, with a red/amber/green result. Free, no sign-up.",
  href: "/check",
  cta: "Free Compliance Self-Check",
};

export const DOWNLOAD_NEXT_STEPS: Record<string, DownloadNextSteps> = {
  "weekly-fire-alarm-test-record": {
    heading: "A record shows the test happened. It does not show the system is right.",
    lead: "If a fault, a recurring false alarm or a change to the building has made you doubt the arrangements, a competent assessor can look at the whole picture. Lion RMS carries out fire risk assessments in London and the Home Counties, including for landlords and managing agents.",
    steps: [FRA, CONSULT, CHECK],
    enquiryService: "fire-risk-assessment",
    priceId: "fire",
    enquiryLabel: "Enquire about a fire risk assessment",
  },
  "fire-drill-record": {
    heading: "A drill record shows people got out. It does not show the plan is right.",
    lead: "Drills test the procedure; the fire risk assessment is where the procedure, the people at risk and the building are judged together. Lion RMS carries out fire risk assessments in London and the Home Counties, for offices, residential blocks and other premises.",
    steps: [FRA, FIRE_TRAINING, CHECK],
    enquiryService: "fire-risk-assessment",
    priceId: "fire",
    enquiryLabel: "Enquire about a fire risk assessment",
  },
  "monthly-emergency-lighting-test-record": {
    heading: "A test record shows the lights came on. It does not show the coverage is right.",
    lead: "Whether the escape routes are adequately lit is a judgement made in the fire risk assessment, not by the test log.",
    steps: [FRA, CONSULT, CHECK],
    enquiryService: "fire-risk-assessment",
    priceId: "fire",
    enquiryLabel: "Enquire about a fire risk assessment",
  },
  "fire-safety-logbook-maintenance-tracker": {
    heading: "A logbook keeps the evidence together. The assessment decides what it should contain.",
    lead: "If the logbook is up to date but the fire risk assessment is not, the records are answering the wrong question.",
    steps: [FRA, CONSULT, CHECK],
    enquiryService: "fire-risk-assessment",
    priceId: "fire",
    enquiryLabel: "Enquire about a fire risk assessment",
  },
  "fire-safety-checklist": {
    heading: "A checklist finds the obvious. An assessment finds what a checklist cannot.",
    lead: "A checklist is a useful start. If the premises, the people using them or the use of the building have changed, the assessment needs to follow.",
    steps: [FRA, CONSULT, CHECK],
    enquiryService: "fire-risk-assessment",
    priceId: "fire",
    enquiryLabel: "Enquire about a fire risk assessment",
  },
  "fire-door-visual-inspection-checklist": {
    heading: "A visual check can flag a door. It cannot certify one.",
    lead: "Where doors fail the check, or the building's compartmentation is in question, the next step is a competent assessment of the building.",
    steps: [
      {
        title: "Fire safety consultancy",
        text: "Advice on fire safety management and compliance for the premises you are responsible for.",
        href: "/services/fire-safety-consultancy",
        cta: "Fire safety consultancy",
      },
      FRA,
    ],
    enquiryService: "fire-risk-assessment",
    priceId: "fire",
    enquiryLabel: "Enquire about a fire risk assessment",
  },
  "workplace-health-safety-inspection-checklist": {
    heading: "An inspection finds hazards. It does not replace a risk assessment, or training for the people running it.",
    lead: "Three things commonly follow a workplace inspection: a proper health and safety review, a separate assessment of the water systems, and managers who understand their responsibilities. Lion RMS helps businesses in London and the Home Counties with health and safety risk assessments and audits.",
    steps: [
      {
        title: "Health and safety consultancy",
        text: "Risk assessments, audits and advice on workplace health and safety.",
        href: "/services/health-safety",
        cta: "Health and safety consultancy",
      },
      {
        title: "Hot and cold water systems",
        text: "Legionella risk assessments of domestic hot and cold water systems in residential, commercial and workplace premises, to HSE L8 and HSG274. Assessment and advice only.",
        href: "/services/legionella-risk-assessment",
        cta: "Legionella risk assessment",
      },
      {
        title: "Managers and supervisors who run the inspections",
        text: "IOSH Managing Safely® is the IOSH course for managers, supervisors and team leaders.",
        href: "/training/iosh-managing-safely",
        cta: "IOSH Managing Safely® training",
      },
    ],
    enquiryService: "training",
    priceId: "health-safety",
    enquiryLabel: "Ask about health and safety support",
  },
  "e-bike-battery-safety-pack": {
    heading: "House rules tell people what to do. The assessment decides whether they are the right rules.",
    lead: "Where bikes are stored and charged, and how that affects the way out, is judged in the fire risk assessment for the building.",
    steps: [
      {
        title: "Does your fire risk assessment cover e-bikes?",
        text: "The Fire Safety Order requires the responsible person to carry out and keep up to date a suitable and sufficient fire risk assessment, which is what the house rules should follow.",
        href: "/services/fire-safety#fire-risk-assessments",
        cta: "Fire risk assessments",
      },
      CONSULT,
      CHECK,
    ],
    enquiryService: "fire-risk-assessment",
    priceId: "fire",
    enquiryLabel: "Enquire about a fire risk assessment",
  },
  "legionella-record-sheets": {
    heading: "Record sheets show the checks were made. They do not show they are the right checks.",
    lead: "A legionella risk assessment decides which outlets to check, how often, and what needs to change.",
    steps: [
      {
        title: "Hot and cold water systems",
        text: "Legionella risk assessments of domestic hot and cold water systems in residential, commercial and workplace premises, to HSE L8 and HSG274. Assessment and advice only.",
        href: "/services/legionella-risk-assessment",
        cta: "Legionella risk assessment",
      },
      {
        title: "Do the people doing the checks understand them?",
        text: "Online Legionella awareness training for people who help to look after hot and cold water in a building.",
        href: "/training/online-courses/legionella-awareness-training",
        cta: "Legionella awareness training",
      },
      {
        title: "Health and safety consultancy",
        text: "Risk assessments, audits and advice on workplace health and safety.",
        href: "/services/health-safety",
        cta: "Health and safety consultancy",
      },
    ],
    enquiryService: "legionella-risk-assessment",
    priceId: "legionella",
    enquiryLabel: "Enquire about a legionella risk assessment",
  },
};
