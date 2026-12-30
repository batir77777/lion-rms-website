// The four online courses, one page each (30 December 2026).
//
// WHY: each course had only a card on /training/online-courses, so no page
// answered a search for a single course. Each now has its own page, rendered by
// app/training/online-courses/[course]/page.tsx from the facts below.
//
// COPY RULES
//   - Lesson titles, question counts and video minutes come from the courses
//     themselves (the training app). Change them together.
//   - Prices are also in lib/prices.js in the training app and on
//     /training/online-courses. Change all three. The picture cards on the
//     homepage and /training read them from here.
//   - Awareness training only. Never claim outside approval, a qualification,
//     or that anyone is ready to use an extinguisher.
//   - STARTER_PACK is for clients on the paid version of the web app, which
//     includes everyone who buys online. It is on the manager's page there.
//   - The templates are free to everyone. Never call them a gift for buyers.

export interface OnlineCourse {
  slug: string;
  name: string;
  /** Page heading. */
  heading: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /** Pounds a person, before VAT. */
  price: number;
  audience: string;
  who: string[];
  lessons: { title: string; learn: string }[];
  facts: string[];
  notFor: string[];
  templates: { slug: string; title: string; use: string }[];
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
}

// Shows every "Buy now" button on the site. Set it to false whenever the shop on
// the web app is shut, because the buy page is not there then.
export const BUY_ONLINE = true;
export const BUY_URL = "https://learn.lionrms.uk/buy";

export const STARTER_PACK = {
  title: "Free starter pack with every order",
  body: "Your manager can download it after signing in, to print or to change in Word.",
  items: [
    "A first-day checklist for new staff",
    "A training record, and a chart of who needs which training",
    "A fire marshal cover chart",
    "A fire card to fill in and put on the wall",
    "A training plan for the year",
    "Six five-minute team talks",
  ],
};

const CHECKED =
  "A chartered safety practitioner (CMIOSH) who also works as a fire engineer (MIFireE). The lessons were made with the help of AI tools, and the videos use a computer-generated voice.";
const CERTIFICATE =
  "Yes, when they finish the course and pass the test. It is a Lion RMS certificate of completion for awareness training, with a number that anyone can check online. It is not a qualification.";
const BUY =
  "Press Buy now, choose the course and the number of people, and pay by card. We email you when the payment has gone through. You then sign in with an emailed link and add your staff. Online buying is for businesses and other organisations.";
const FIRE_LAW =
  "In England and Wales, the Regulatory Reform (Fire Safety) Order 2005 says employers must give employees adequate safety training when they start work and when they are exposed to new or increased risks. It must be repeated periodically where appropriate.";

export const ONLINE_COURSES: readonly OnlineCourse[] = [
  {
    slug: "fire-marshal-training",
    name: "Fire marshal and fire extinguisher awareness",
    heading: "Fire marshal training online",
    metaTitle: "Fire Marshal Training Online, £20 + VAT",
    metaDescription:
      "Online fire marshal and fire warden awareness training for offices and shops. Nine video lessons, a test and a certificate. £20 plus VAT a person.",
    intro:
      "Awareness training for fire marshals and fire wardens in offices, shops and similar workplaces. Your staff learn on a phone or computer, at a time that suits you.",
    price: 20,
    audience: "Fire marshals and fire wardens",
    who: [
      "People chosen to be a fire marshal or fire warden",
      "Deputies who cover when a marshal is away",
      "Managers who want to understand what a marshal does",
    ],
    lessons: [
      { title: "What a fire marshal does, and does not do", learn: "The duties, and the limits of the role" },
      { title: "How fire and smoke spread, and why doors matter", learn: "Why speed and closed doors save lives" },
      { title: "Everyday checks", learn: "Finding and reporting problems before a fire" },
      { title: "When the alarm sounds", learn: "The right actions in the right order" },
      { title: "Helping people who need support, and people who refuse to leave", learn: "Planning help in advance, and when to stop trying" },
      { title: "Assembly point, roll call and reporting", learn: "Giving a report that the fire service can use" },
      { title: "Know your extinguishers", learn: "Matching each type to the right fire" },
      { title: "Tackle it or leave it?", learn: "Deciding quickly if an extinguisher is a safe choice" },
      { title: "How an extinguisher is used, and what happens afterwards", learn: "The steps, ready for a practical session" },
    ],
    facts: [
      "About 13 minutes of video in the nine main lessons, with the same words written below",
      "Practice decisions and an 18-question test",
      "Allow about one hour for each person. This is our estimate",
      "Extra lessons on batteries and e-bikes, alarms and signs, kitchens and hot work, fire drills, and real fires",
      "An optional virtual drill on your own floor plan, for an extra price",
    ],
    notFor: [
      "It does not make anyone ready to use a fire extinguisher. That needs practical training.",
      "It does not replace fire drills, your fire risk assessment or showing marshals their own building.",
      "It is not for care homes, hospitals, high-rise or high-risk buildings.",
    ],
    templates: [
      { slug: "fire-drill-record", title: "Fire drill record", use: "Write down how each drill went and what to put right" },
      { slug: "weekly-fire-alarm-test-record", title: "Weekly fire alarm test record", use: "Twelve months of weekly tests in one place" },
      { slug: "fire-safety-logbook-maintenance-tracker", title: "Fire safety logbook", use: "Keep tests, servicing, training and drills together" },
      { slug: "fire-door-visual-inspection-checklist", title: "Fire door checklist", use: "Routine visual checks between formal inspections" },
    ],
    faqs: [
      { q: "Is a fire marshal the same as a fire warden?", a: "Many workplaces use the two names for the same job. This course covers both. What matters is that each person knows the duties your workplace has given them." },
      { q: "Is online fire marshal training enough on its own?", a: "It teaches what a marshal needs to know. Marshals also need to be shown your own building and evacuation plan, and to take part in drills. Anyone expected to use an extinguisher needs practical training." },
      { q: "How many fire marshals do we need?", a: "There is no single number for every workplace. Your fire risk assessment should decide it, looking at your building, the people in it, shifts, holidays and sickness." },
      { q: "Does the law require fire safety training?", a: FIRE_LAW },
      { q: "Do people get a certificate?", a: CERTIFICATE },
      { q: "Can you train our marshals in person?", a: "Yes. We run practical fire marshal sessions at your premises. Please contact us and tell us how many people you have." },
      { q: "Who checks the course?", a: CHECKED },
      { q: "How do we buy it?", a: BUY },
    ],
    related: [
      { label: "Fire safety training for all staff", href: "/training/online-courses/fire-safety-training" },
      { label: "Training at your workplace", href: "/services/health-safety-training" },
      { label: "Fire risk assessments", href: "/services/fire-safety" },
    ],
  },
  {
    slug: "fire-safety-training",
    name: "Fire safety for all staff",
    heading: "Fire safety training for staff, online",
    metaTitle: "Online Fire Safety Training for Staff, £10 + VAT",
    metaDescription:
      "Online fire safety awareness training for all staff and new starters in offices and shops. Five video lessons, a test and a certificate. £10 plus VAT a person.",
    intro:
      "Fire safety awareness for everyone at work, including new starters. Five short lessons on preventing a fire, and on what to do if one starts.",
    price: 10,
    audience: "All employees, including new starters",
    who: ["New starters, as part of their induction", "All staff in offices, shops and similar workplaces", "People who need a refresher"],
    lessons: [
      { title: "Your part in fire safety", learn: "What is expected of you, and what to find out at your workplace" },
      { title: "Stopping a fire before it starts", learn: "Everyday things that cause fires, and how to put them right" },
      { title: "Keep the way out clear", learn: "Why escape routes and closed doors save lives" },
      { title: "Finding a fire, or hearing the alarm", learn: "The right things in the right order" },
      { title: "Getting everyone out, and staying out", learn: "Helping others without putting yourself in danger" },
    ],
    facts: [
      "About 8 minutes of video, with the same words written below",
      "Practice questions, then a 10-question test",
      "A workplace checklist to go through at your own building, which a manager confirms",
    ],
    notFor: [
      "It does not replace showing staff the exits, the alarm and the assembly point in your own building.",
      "It does not train fire marshals or teach anyone to use an extinguisher.",
      "It is not for care homes, hospitals, high-rise or high-risk buildings.",
    ],
    templates: [
      { slug: "fire-safety-checklist", title: "Fire safety checklist", use: "Walk round your building and check the basics" },
      { slug: "fire-drill-record", title: "Fire drill record", use: "Write down how each drill went and what to put right" },
      { slug: "fire-safety-logbook-maintenance-tracker", title: "Fire safety logbook", use: "Keep tests, servicing, training and drills together" },
    ],
    faqs: [
      { q: "Does the law require fire safety training for staff?", a: FIRE_LAW },
      { q: "How often should staff do fire safety training?", a: "The law does not give one fixed period. Train people when they start and when the risks change, and repeat it as often as your fire risk assessment says you need to." },
      { q: "Is this the same as the fire marshal course?", a: "No. This course is for everyone. People who help to clear the building should take the fire marshal course." },
      { q: "Do people get a certificate?", a: CERTIFICATE },
      { q: "Can we use it for new starters?", a: "Yes. Buy the places you need and use them within 12 months. Each new starter must also be shown your own building." },
      { q: "Who checks the course?", a: CHECKED },
      { q: "How do we buy it?", a: BUY },
    ],
    related: [
      { label: "Fire marshal training online", href: "/training/online-courses/fire-marshal-training" },
      { label: "Health and safety training for staff", href: "/training/online-courses/health-and-safety-training" },
      { label: "Fire risk assessments", href: "/services/fire-safety" },
    ],
  },
  {
    slug: "health-and-safety-training",
    name: "Health and safety basics",
    heading: "Health and safety training for staff, online",
    metaTitle: "Online Health & Safety Training for Staff, £10 + VAT",
    metaDescription:
      "Online health and safety awareness training for staff and new starters in offices and shops. Five video lessons, a test and a certificate. £10 plus VAT a person.",
    intro:
      "Health and safety awareness for everyone at work, including new starters. Five short lessons on spotting hazards, working safely and getting help.",
    price: 10,
    audience: "All employees, including new starters",
    who: ["New starters, as part of their induction", "All staff in offices, shops and similar workplaces", "People who need a refresher"],
    lessons: [
      { title: "Your part, and your employer’s part", learn: "Who must do what, and when to stop and ask" },
      { title: "Spot it, sort it, report it", learn: "Noticing what could cause harm, and what to do about it" },
      { title: "Moving about safely", learn: "Avoiding slips, trips and falls, and staying clear of vehicles" },
      { title: "Everyday tasks", learn: "Simple rules for lifting, screens, cleaning products, electrical items and stepladders" },
      { title: "When something goes wrong", learn: "Getting help, reporting it, and speaking up if you are struggling" },
    ],
    facts: [
      "About 11 minutes of video, with the same words written below",
      "Practice questions, then a 10-question test",
      "A workplace checklist to go through with someone who knows the job, which a manager confirms",
    ],
    notFor: [
      "It has no lessons on asbestos, noise, vibration, machinery, driving for work or lifting people.",
      "It does not replace your risk assessments, or showing people their own job and workplace.",
      "It does not replace practical training for lifting, machinery, ladders or dangerous substances.",
    ],
    templates: [
      { slug: "workplace-health-safety-inspection-checklist", title: "Workplace inspection checklist", use: "Check your workplace, with a plan for putting things right" },
      { slug: "fire-safety-checklist", title: "Fire safety checklist", use: "Walk round your building and check the basics" },
    ],
    faqs: [
      { q: "Does the law require health and safety training?", a: "Yes. Employers in Great Britain must give employees the information, instruction and training they need to work safely, so far as is reasonably practicable. What each person needs depends on their job and its risks." },
      { q: "Is this an IOSH course?", a: "No. It is our own awareness course for staff. If you need training for managers, we offer IOSH Managing Safely® separately." },
      { q: "Is it enough for a new starter’s induction?", a: "It covers the general part. You also need to show each person their own job, workplace, hazards and emergency arrangements. The checklist at the end helps with this." },
      { q: "Do people get a certificate?", a: CERTIFICATE },
      { q: "Who checks the course?", a: CHECKED },
      { q: "How do we buy it?", a: BUY },
    ],
    related: [
      { label: "Fire safety training for staff", href: "/training/online-courses/fire-safety-training" },
      { label: "IOSH Managing Safely® for managers", href: "/training/iosh-managing-safely" },
      { label: "Health and safety consultancy", href: "/services/health-safety" },
    ],
  },
  {
    slug: "legionella-awareness-training",
    name: "Legionella awareness",
    heading: "Legionella awareness training online",
    metaTitle: "Legionella Awareness Training Online, £15 + VAT",
    metaDescription:
      "Online Legionella awareness training for people who help look after hot and cold water. Five video lessons, a test and a certificate. £15 plus VAT a person.",
    intro:
      "For people who help to look after the hot and cold water in offices, shops and similar buildings. Learn where legionella grows, which simple checks matter, and when to report a problem.",
    price: 15,
    audience: "Caretakers, facilities staff and others who help to look after hot and cold water",
    who: ["Caretakers and facilities staff", "Office and shop managers", "Anyone who runs taps, takes temperatures or keeps the water records"],
    lessons: [
      { title: "What legionella is", learn: "How people become ill, and who is more at risk" },
      { title: "Where it grows", learn: "Places and conditions that help it to grow and spread" },
      { title: "Who is responsible", learn: "Who does what, and the limits of your own role" },
      { title: "Simple checks and records", learn: "Flushing, temperature checks, shower cleaning and honest records" },
      { title: "When to report, and what to do", learn: "Acting safely, and what to do if someone may be ill" },
    ],
    facts: [
      "About 10 minutes of video, with the same words written below",
      "Practice questions, then a 10-question test",
      "A building checklist to go through with someone who knows the water system, which a manager confirms",
    ],
    notFor: [
      "It does not train anyone to do a legionella risk assessment, take samples, treat water or be the responsible person.",
      "It is not enough for cooling towers, spa pools, hospitals, care homes or dental surgeries.",
      "It does not replace showing people their own building and their own jobs.",
    ],
    templates: [
      { slug: "legionella-record-sheets", title: "Legionella record sheets", use: "Record flushing, temperature and cleaning checks" },
    ],
    faqs: [
      { q: "Who needs legionella awareness training?", a: "People who help to look after a building’s water, for example by running taps, taking temperatures, cleaning shower heads or keeping records. They need to understand the job they have been given." },
      { q: "Does this course make someone the responsible person?", a: "No. The responsible person needs enough authority, skills, knowledge of the system and experience for your building. This course is awareness training for people who help." },
      { q: "Do we still need a legionella risk assessment?", a: "Yes. If you are an employer or in control of premises, you need to assess the risk from your water systems. The assessment decides which checks you need. We can do this for you as a separate service." },
      { q: "Do people get a certificate?", a: CERTIFICATE },
      { q: "Who checks the course?", a: CHECKED },
      { q: "How do we buy it?", a: BUY },
    ],
    related: [
      { label: "Legionella risk assessment", href: "/services/legionella-risk-assessment" },
      { label: "Health and safety training for staff", href: "/training/online-courses/health-and-safety-training" },
      { label: "All online courses", href: "/training/online-courses" },
    ],
  },
];

export const getOnlineCourse = (slug: string) => ONLINE_COURSES.find((c) => c.slug === slug);
export const onlineCoursePath = (slug: string) => `/training/online-courses/${slug}`;
