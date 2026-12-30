import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ServiceHero from "@/components/ServiceHero";
import EnquiryBand from "@/components/EnquiryBand";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqAccordion from "@/components/FaqAccordion";
import { DEFAULT_OG_IMAGE } from "@/lib/content-jsonld";
import { trainingCoursePath, TRAINING_PATH } from "@/lib/training";
import OnlineCourseArt from "@/components/OnlineCourseArt";
import { BUY_ONLINE, BUY_URL, STARTER_PACK, getOnlineCourse, onlineCoursePath, withVat } from "@/lib/online-courses";

/*
 * Online training, four courses.
 *
 * Copy discipline:
 *   - WEB_APP_OPEN shows the sign-in button. Set it to false to show
 *     "Opening soon" instead.
 *   - BUY_ONLINE, in lib/online-courses.ts, shows the "Buy now" buttons.
 *   - Prices are also in lib/prices.js in the training app. Change both.
 *   - Prices were set by the director on 27 and 28 December 2026.
 *   - It is awareness training. Never say it makes anyone ready to use an
 *     extinguisher, or that it replaces a drill or a fire risk assessment.
 *   - The director asked on 30 December 2026 for the lists of what the courses
 *     leave out to come off these pages. The terms of sale in the training app
 *     keep them. Keep the "alongside" line and the "right for our workplace"
 *     question here.
 *   - It is not an IOSH course and has no outside approval; claim none.
 */
const WEB_APP_OPEN = true;
const WEB_APP_URL = "https://learn.lionrms.uk";

const PATH = trainingCoursePath("online-courses");
const ENQUIRY_HREF = "/contact?service=training";
const TITLE = "Online Fire, Health & Safety and Legionella Training";
const DESCRIPTION =
  "Online awareness courses for all kinds of workplaces: fire marshal, fire safety for all staff, health and safety basics, and Legionella.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: "website", title: TITLE, description: DESCRIPTION, url: PATH, images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
};

const COURSES: { name: string; slug: string; who: string; points: string[]; where: string }[] = [
  {
    name: "Fire marshal and fire extinguisher awareness",
    slug: "fire-marshal-training",
    who: "For people who will act as fire marshals or wardens",
    points: [
      "Nine short lessons, each with a video",
      "Practice decisions and an 18-question test",
      "Optional virtual drill on your own floor plan",
    ],
    where: "On the web app, or on your own computers",
  },
  {
    name: "Fire safety for all staff",
    slug: "fire-safety-training",
    who: "For everyone at work, including new starters",
    points: [
      "Five short lessons, each with a video",
      "A 10-question test",
      "What to do when you find a fire or hear the alarm",
    ],
    where: "On the web app only",
  },
  {
    name: "Health and safety basics",
    slug: "health-and-safety-training",
    who: "For everyone at work, including new starters",
    points: [
      "Five short lessons, each with a video",
      "A 10-question test",
      "Spotting hazards, slips and trips, everyday tasks, and what to do after an accident",
    ],
    where: "On the web app only",
  },
  {
    name: "Legionella awareness",
    slug: "legionella-awareness-training",
    who: "For people who help to look after a building’s hot and cold water",
    points: [
      "Five short lessons, each with a video",
      "A 10-question test",
      "Where legionella grows, simple checks and records, and when to report a problem",
    ],
    where: "On the web app only",
  },
];

const PRICES = [
  ["Fire marshal course, with certificate", "£20 plus VAT a person (£24 including VAT)"],
  ["Fire safety for all staff, with certificate", "£10 plus VAT a person (£12 including VAT)"],
  ["Health and safety basics, with certificate", "£10 plus VAT a person (£12 including VAT)"],
  ["Legionella awareness, with certificate", "£15 plus VAT a person (£18 including VAT)"],
  ["Your own floor plan and virtual drill for the fire marshal course: one floor of one building, including one check at the building", "£150 plus VAT"],
  ["Larger buildings or more floors", "Ask us for a price"],
];

const SCREENS = [
  { src: "/img/training/online-lesson.jpg", alt: "A lesson on a phone, with a video at the top and the same words written below", title: "Watch and read", text: "Everything said in the video is also written below it." },
  { src: "/img/training/online-question.jpg", alt: "A practice question with the right answer marked in green and the reason below it", title: "Check what you know", text: "Each answer comes with a short reason." },
  { src: "/img/training/online-drill.jpg", alt: "A virtual fire drill on the floor plan of an invented office, with choices to make", title: "Practise a drill", text: "Make decisions on your own floor plan, if you choose that option." },
];

const STEPS = [
  { name: "Choose your courses", desc: "Buy online now. If you want your own floor plan, or the course as files, ask us first." },
  { name: "Pay", desc: "Pay online by card, or order through us with a short written agreement. You get an invoice either way." },
  { name: "Add your staff", desc: "You add the people who need training. If you want your own plan, we draw it, check it at your building and ask you to confirm it." },
  { name: "Your staff learn", desc: "They can stop and come back later. Everyone who finishes the course and passes the test gets a certificate." },
];

const FAQS = [
  { q: "What happens after I buy online?", a: "We email you when the payment has gone through. Type your email address on the sign-in page and we send you a link, so you do not need a password. If you bought for yourself, your course is ready to start. If you bought for a business, add your staff. You have 12 months to use the places you buy." },
  { q: "Can I buy a course for myself?", a: "Yes, if you are 18 or over and live in the UK. Press Buy now and choose \"Myself\". You see the full price with VAT, and your course opens as soon as you have paid. You have 14 days to change your mind, as long as you have not started the course. If you need it for a job, ask the employer first what training they want." },
  { q: "Do staff need to install anything?", a: "No. The web app opens in an ordinary web browser on a phone or computer. The version for your own computers is a set of files that opens in Microsoft Edge or Google Chrome." },
  { q: "How long does the fire marshal course take?", a: "Allow about one hour for each person. This is our estimate, and people can stop and come back." },
  { q: "Is it right for our workplace?", a: "Yes, for most workplaces. The courses teach the basics that offices, shops, schools, cafés, hotels, workshops, warehouses and others share. Every workplace must also train staff in its own risks and procedures. In care homes, clinics and hospitals this matters even more, because the fire plan and water checks are often different. Ask us and we can help with that part too." },
  { q: "Do people get a certificate?", a: "Yes, when they finish the course and pass the test. It is a Lion RMS certificate of completion for awareness training. It is not a qualification." },
  { q: "Who checks the advice in the courses?", a: "It is checked by a chartered safety practitioner (CMIOSH) who also works as a fire engineer (MIFireE). The lessons were made with the help of AI tools, and the videos use a computer-generated voice." },
  { q: "Can you train our staff in person instead?", a: "Yes. We also run practical workplace sessions at your premises, including fire marshal training. Tell us what you need when you enquire." },
];

const card = "h-full rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7";
const h2 = "text-2xl font-extrabold text-navy-900 sm:text-3xl";
const para = "text-[17px] leading-relaxed text-slate-700";
const ticks = "mt-4 space-y-2.5 text-[17px] leading-relaxed text-slate-700";

function Tick({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-teal-500" />
      <span>{children}</span>
    </li>
  );
}

export default function OnlineCoursesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[{ name: "Home", path: "/" }, { name: "Training", path: TRAINING_PATH }, { name: "Online training" }]}
      />
      <ServiceHero
        eyebrow="Online training"
        title="Online safety training for your staff"
        body="Short video lessons, a test and a certificate, in fire safety, health and safety and Legionella awareness."
        crumbs={[{ name: "Home", href: "/" }, { name: "Training", href: TRAINING_PATH }, { name: "Online training" }]}
        primaryHref={BUY_ONLINE ? BUY_URL : ENQUIRY_HREF}
        primaryLabel={BUY_ONLINE ? "Buy now" : "Enquire about online training"}
        accent
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-6">
          <div id="courses" className="scroll-mt-28">
            <h2 className={h2}>Choose a course</h2>
            <p className={`mt-3 max-w-2xl ${para}`}>For all kinds of workplaces in England and Wales, and for everyone from new starters to managers. They are awareness courses, to use alongside your own fire drills, practical training and risk assessments.</p>
            <div className="mt-7 grid gap-6 md:grid-cols-2">
              {COURSES.map((c) => (
                <div key={c.name} className="flex h-full flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-sm">
                  <OnlineCourseArt slug={c.slug} sizes="(min-width: 768px) 50vw, 100vw" className="h-44 sm:h-56" />
                  <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <h3 className="text-xl font-bold leading-snug text-navy-900">
                    <Link href={onlineCoursePath(c.slug)} className="underline decoration-slate-300 underline-offset-4 hover:decoration-teal-600">{c.name}</Link>
                  </h3>
                  <p className="mt-1.5 font-semibold text-teal-800">{c.who}</p>
                  <ul className={`${ticks} mb-5`}>{c.points.map((p) => <Tick key={p}>{p}</Tick>)}</ul>
                  <p className="mt-auto border-t border-slate-100 pt-4 text-navy-900">
                    <span className="text-4xl font-extrabold">£{getOnlineCourse(c.slug)?.price}</span>{" "}
                    <span className="text-base text-slate-700">plus VAT a person (£{withVat(getOnlineCourse(c.slug)?.price ?? 0)} including VAT)</span>
                  </p>
                  <p className="mt-1 text-base text-slate-600">{c.where}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-5">
                    {BUY_ONLINE && <a href={BUY_URL} aria-label={`Buy now: ${c.name}`} className="inline-flex min-h-11 items-center rounded-full bg-teal-700 px-6 py-2.5 text-base font-bold text-white transition hover:bg-teal-800">Buy now</a>}
                    <Link href={onlineCoursePath(c.slug)} aria-label={`See the course: ${c.name}`} className="text-base font-bold text-teal-800 underline decoration-teal-800/30 underline-offset-4 hover:decoration-teal-800">See the course</Link>
                  </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="how-it-looks" className="scroll-mt-28">
            <h2 className={h2}>What your staff see</h2>
            <p className={`mt-3 max-w-2xl ${para}`}>These are real screens from the fire marshal course. The people and the building in them are invented.</p>
            <div className="mt-7 grid gap-8 sm:grid-cols-3">
              {SCREENS.map((s) => (
                <figure key={s.src} className="mx-auto w-full max-w-[300px]">
                  <div className="overflow-hidden rounded-[22px] border-[6px] border-navy-900 bg-navy-900 shadow-lg">
                    <Image src={s.src} alt={s.alt} width={585} height={930} sizes="300px" className="h-auto w-full rounded-[16px]" />
                  </div>
                  <figcaption className="mt-4">
                    <span className="block text-lg font-bold text-navy-900">{s.title}</span>
                    <span className="mt-1 block text-base leading-relaxed text-slate-700">{s.text}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div id="ways-to-learn" className="scroll-mt-28">
            <h2 className={h2}>Two ways to take it</h2>
            <div className="mt-7 grid gap-6 md:grid-cols-2">
              <div className="h-full rounded-[18px] border border-teal-200 bg-teal-50/60 p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-bold text-navy-900">On our web app</h3>
                  {!WEB_APP_OPEN && (
                    <span className="rounded-full bg-navy-900 px-3 py-1 text-sm font-semibold text-white">Opening soon</span>
                  )}
                </div>
                <ul className={ticks}>
                  <Tick>Staff sign in on a phone or computer, with an emailed link or a personal code</Tick>
                  <Tick>You see who has started, who has finished and who needs a reminder</Tick>
                  <Tick>Anyone you show a certificate to can check its number online</Tick>
                </ul>
                {WEB_APP_OPEN ? (
                  <a href={WEB_APP_URL} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-teal-700 px-7 py-3 text-base font-semibold text-white transition hover:bg-teal-800">
                    Sign in to training
                  </a>
                ) : (
                  <p className="mt-5 text-base text-slate-700">Tell us if you would like to know when it opens.</p>
                )}
              </div>
              <div className={card}>
                <h3 className="text-xl font-bold text-navy-900">On your own computers</h3>
                <ul className={ticks}>
                  <Tick>We send you the fire marshal course as files, with simple instructions</Tick>
                  <Tick>There is no sign-in, and the results stay with you</Tick>
                  <Tick>You keep your own record of who has passed</Tick>
                </ul>
              </div>
            </div>
          </div>

          <div id="prices" className="scroll-mt-28">
            <h2 className={h2}>Prices</h2>
            <dl className="mt-6 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
              {PRICES.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,1fr)_220px] sm:gap-6">
                  <dt className={para}>{k}</dt>
                  <dd className="text-[17px] font-bold text-navy-900 sm:text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <p className={`mt-5 max-w-3xl ${para}`}>
              <strong className="font-bold text-navy-900">Larger groups:</strong> 10% off the course prices when you buy 25 or more places in one order, in any mix of courses. This does not apply to the floor plan and virtual drill.
            </p>
            {BUY_ONLINE && (
              <div className="mt-7 max-w-3xl rounded-[18px] border border-teal-200 bg-teal-50/60 p-5 sm:p-7">
                <h3 className="text-xl font-bold text-navy-900">Buy the courses online</h3>
                <p className={`mt-2 ${para}`}>
                  For businesses and other organisations, and for private people who want a course for themselves. Choose the courses and pay by card. You see the full price, with VAT, before you pay.
                </p>
                <p className={`mt-3 ${para}`}>
                  <strong className="font-bold text-navy-900">{STARTER_PACK.title}:</strong> a first-day checklist, training record, fire marshal cover chart, fire card for the wall, plan for the year and six short team talks.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a href={BUY_URL} className="inline-flex min-h-12 items-center rounded-full bg-teal-700 px-8 py-3 text-base font-bold text-white transition hover:bg-teal-800">
                    Buy now
                  </a>
                  <Link href={ENQUIRY_HREF} className="inline-flex min-h-12 items-center text-base font-semibold text-navy-900 underline decoration-slate-400 underline-offset-4">
                    Ask about a floor plan and drill
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div id="how-it-works" className="scroll-mt-28">
            <h2 className={h2}>How to get started</h2>
            <ol className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.name}>
                  <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-base font-bold text-white">{i + 1}</span>
                  <h3 className="mt-3 text-lg font-bold text-navy-900">{s.name}</h3>
                  <p className="mt-1.5 text-base leading-relaxed text-slate-700">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>

          <div id="free-templates" className="scroll-mt-28 max-w-3xl">
            <h2 className={h2}>Free checklists and records</h2>
            <p className={`mt-3 ${para}`}>
              Fire drill records, alarm test records, a workplace inspection checklist, Legionella record sheets and more. They are free for everyone, whether you buy a course or not.
            </p>
            <Link href="/downloads" className="mt-3 inline-flex min-h-12 items-center text-base font-semibold text-navy-900 underline decoration-slate-400 underline-offset-4">
              See the free downloads
            </Link>
          </div>

          <div id="faq" className="scroll-mt-28 max-w-3xl">
            <h2 className={`${h2} mb-6`}>Common questions</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>

      <EnquiryBand
        id="enquiry"
        heading="Ask about online training"
        body="Tell us how many people need training and what your building is like. We will come back to you with the options and a price."
        href={ENQUIRY_HREF}
        label="Enquire about online training"
      />
    </>
  );
}
