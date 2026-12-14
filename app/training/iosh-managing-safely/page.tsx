import type { Metadata } from "next";
import Link from "next/link";
import PhotoHero from "@/components/PhotoHero";
import Reveal from "@/components/Reveal";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqAccordion from "@/components/FaqAccordion";
import IoshApprovedCentre from "@/components/IoshApprovedCentre";
import { SITE, SITE_URL, COVERAGE_COUNTIES } from "@/lib/site";
import { DEFAULT_OG_IMAGE, buildFaqPageSchema } from "@/lib/content-jsonld";
import { getTrainingCourse, trainingCoursePath, trainingCourseUrl, TRAINING_PATH } from "@/lib/training";

/*
 * IOSH Managing Safely® course page.
 *
 * Copy discipline (the full rules are in lib/training.ts):
 *   - Only what IOSH itself publishes about the course is stated as fact.
 *   - Delivery is stated only as the two formats IOSH confirmed on
 *     14 December 2026 (classroom and live tutor-led online) and the full
 *     course length IOSH publishes (equivalent to three days). Dates, prices,
 *     venue and trainer are not stated; each is "agreed at enquiry".
 *   - "IOSH Approved Centre" and the provider logo appear only through
 *     <IoshApprovedCentre />, using the logo and number IOSH issued (4891).
 *   - Never "accredited", "IOSH-approved" or "licensed".
 */

const COURSE = getTrainingCourse("iosh-managing-safely")!;
const PATH = trainingCoursePath(COURSE.slug);
const ENQUIRY_HREF = "/contact?service=iosh-managing-safely";

export const metadata: Metadata = {
  title: COURSE.metaTitle,
  description: COURSE.metaDescription,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    title: COURSE.metaTitle,
    description: COURSE.metaDescription,
    url: PATH,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: COURSE.metaTitle,
    description: COURSE.metaDescription,
    images: [DEFAULT_OG_IMAGE],
  },
};

const AUDIENCE = [
  {
    name: "Managers",
    desc: "People responsible for a team, department or site who need to understand how health and safety fits into running it.",
  },
  {
    name: "Supervisors",
    desc: "People who direct day-to-day work and are the first to see how tasks are actually carried out.",
  },
  {
    name: "Team leaders",
    desc: "People who lead a group of colleagues and set the example for how work is done safely.",
  },
];

// IOSH's six published areas. The headings are IOSH's own; the one-line
// descriptions are kept deliberately general and are checked against IOSH's
// course outline before publication (see IOSH_OUTSTANDING in lib/training.ts).
const AREAS = [
  { name: "Assessing risks", desc: "How to identify and assess the risks in the work you manage." },
  { name: "Controlling risks", desc: "How risks are controlled, and what that means for the people you manage." },
  { name: "Understanding responsibilities", desc: "Your own health and safety responsibilities, and those of others at work." },
  { name: "Understanding hazards", desc: "How to recognise common workplace hazards." },
  { name: "Investigating incidents", desc: "Why incidents are investigated and how that learning is used." },
  { name: "Measuring performance", desc: "How health and safety performance is monitored and measured." },
];

const FAQS = [
  {
    q: "Who is IOSH Managing Safely® for?",
    a: "IOSH designed Managing Safely® for line managers, team leaders and supervisors in any sector and any size of organisation. IOSH states that no previous health and safety experience is needed.",
  },
  {
    q: "What does the course cover?",
    a: "IOSH sets the course around six areas: assessing risks, controlling risks, understanding responsibilities, understanding hazards, investigating incidents and measuring performance.",
  },
  {
    q: "How do delegates pass?",
    a: "IOSH requires delegates to attend all sessions and to pass the end-of-course assessment. We confirm the assessment arrangements for your group when you enquire.",
  },
  {
    q: "How is the course delivered?",
    a: "We offer IOSH Managing Safely® as live, tutor-led online training across the UK. Classroom and in-house training is focused on London and the Home Counties, with other UK locations by individual arrangement. Dates, venue or platform and joining arrangements are agreed when you enquire.",
  },
  {
    q: "Is there a refresher course?",
    a: "IOSH offers a one-day Managing Safely® refresher for delegates who have completed the full course. We can explain IOSH's current guidance on refreshers when you enquire.",
  },
  {
    q: "Can you run the course for our organisation?",
    a: "Yes, in-house and group training is available to discuss. Where the course runs, in what format and on which dates is agreed with you when you enquire, and prices are provided on enquiry.",
  },
  {
    q: "Is this the same as your other training sessions?",
    a: "No. IOSH Managing Safely® is an IOSH course, with content, assessment and certification set by IOSH. Our practical workplace sessions, such as fire marshal and manual handling awareness, are separate and are not IOSH courses.",
  },
];

const RELATED = [
  { label: "Health & safety consultancy", href: "/services/health-safety" },
  { label: "Construction health & safety", href: "/services/construction-health-safety" },
  { label: "Our practical workplace training sessions", href: "/services/health-safety-training" },
  { label: "Risk assessment explained", href: "/guides/health-and-safety-risk-assessment-explained" },
];

export default function IoshManagingSafelyPage() {
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: COURSE.title,
    description: COURSE.metaDescription,
    url: trainingCourseUrl(COURSE.slug),
    inLanguage: "en-GB",
    provider: { "@type": "Organization", name: SITE.name, url: SITE_URL },
    audience: { "@type": "Audience", audienceType: "Managers, supervisors and team leaders" },
    areaServed: [
      { "@type": "City", name: "London" },
      ...COVERAGE_COUNTIES.map((c) => ({ "@type": "AdministrativeArea", name: c })),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqPageSchema(FAQS)) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Training", path: TRAINING_PATH },
          { name: COURSE.title },
        ]}
      />

      <PhotoHero
        eyebrow="IOSH course"
        title="IOSH Managing Safely® Training"
        body={[
          "IOSH Managing Safely® is an IOSH course for managers, supervisors and team leaders who need to understand their health and safety responsibilities, in any sector and any size of organisation.",
          "Lion Risk Management Solutions Ltd delivers the course as live tutor-led online training for organisations across the UK. Classroom and in-house corporate training is focused on London and the Home Counties, with other UK locations by individual arrangement.",
        ]}
      >
        <div className="flex flex-wrap gap-4">
          <Link
            href={ENQUIRY_HREF}
            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white shadow-lg transition hover:opacity-90"
            style={{ background: "linear-gradient(135deg,#0c1f3f,#0ea5a0)" }}
          >
            Enquire about IOSH Managing Safely® &rarr;
          </Link>
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center rounded-full border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 transition hover:border-teal-200 hover:text-teal-700"
          >
            Call {SITE.phone}
          </a>
        </div>
      </PhotoHero>

      <section className="bg-white pb-20">
        <div className="mx-auto max-w-5xl space-y-16 px-4 sm:px-6">
          {/* Overview */}
          <div id="overview" className="scroll-mt-28">
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Overview
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900">About the course</h2>
            </div>
            <div className="max-w-3xl space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Managing Safely® is IOSH&apos;s course for people who run teams. It gives managers,
                supervisors and team leaders a working understanding of the health and safety
                responsibilities that come with that role, so that safety is part of how work is
                managed rather than something handed to someone else.
              </p>
              <p>
                It is set up for people in any sector and any size of organisation, and IOSH states that
                no previous health and safety experience is needed.
              </p>
            </div>
          </div>

          {/* Who it is for */}
          <div id="who-it-is-for" className="scroll-mt-28">
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Audience
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900">Who it is for</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-500">
                IOSH designed Managing Safely® for line managers, team leaders and supervisors.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {AUDIENCE.map((a, i) => (
                <Reveal key={a.name} delay={i * 50}>
                  <div className="h-full rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:border-teal-100 hover:shadow-md">
                    <h3 className="mb-2 text-lg font-bold text-navy-900">{a.name}</h3>
                    <p className="text-base leading-relaxed text-slate-500">{a.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Objectives and learning outcomes */}
          <div id="learning-outcomes" className="scroll-mt-28">
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Objectives
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900">Course objectives and learning outcomes</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-500">
                IOSH builds Managing Safely® around six areas. Delegates leave able to approach each of
                them as part of managing their own team.
              </p>
            </div>
            <ol className="grid gap-6 sm:grid-cols-2">
              {AREAS.map((a, i) => (
                <li key={a.name}>
                  <Reveal delay={i * 50}>
                    <div className="h-full rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:border-teal-100 hover:shadow-md">
                      <h3 className="mb-2 text-lg font-bold text-navy-900">{a.name}</h3>
                      <p className="text-base leading-relaxed text-slate-500">{a.desc}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* Content and assessment */}
          <div id="content-and-assessment" className="scroll-mt-28">
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Content and assessment
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900">Course content and assessment requirements</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-500">
                The content, assessment and certificate requirements are set by IOSH, not by us.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  name: "Attendance",
                  desc: "IOSH requires delegates to attend all sessions of the course.",
                },
                {
                  name: "Assessment",
                  desc: "Delegates must pass the end-of-course assessment. We confirm the assessment arrangements for your group when you enquire.",
                },
                {
                  name: "Certificate",
                  desc: "Successful delegates receive an IOSH Managing Safely® certificate, which IOSH states can be verified online.",
                },
                {
                  name: "Delivery, duration and dates",
                  desc: "Live tutor-led online delivery across the UK, or classroom and in-house delivery focused on London and the Home Counties (other UK locations by individual arrangement). IOSH sets the full course at the equivalent of three days. Dates, venue or platform and the session pattern are agreed with you when you enquire.",
                },
              ].map((item, i) => (
                <Reveal key={item.name} delay={i * 50}>
                  <div className="h-full rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:border-teal-100 hover:shadow-md">
                    <h3 className="mb-2 text-lg font-bold text-navy-900">{item.name}</h3>
                    <p className="text-base leading-relaxed text-slate-500">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Corporate and group */}
          <div id="in-house-and-group-training" className="scroll-mt-28">
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Organisations
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900">In-house, corporate and group training</h2>
            </div>
            <div className="max-w-3xl space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                If you need to train several managers, supervisors or team leaders, we can discuss an
                in-house or group course for your organisation, including organisations with more than
                one site.
              </p>
              <p>
                Tell us how many people need to attend, who they are and where they are based. We
                confirm the format, location, dates and price for your group with you directly.
                Course availability and pricing are provided on enquiry.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href={ENQUIRY_HREF}
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white shadow-lg transition hover:opacity-90"
                style={{ background: "linear-gradient(135deg,#0c1f3f,#0ea5a0)" }}
              >
                Enquire about group training &rarr;
              </Link>
            </div>
          </div>

          {/* FAQ */}
          <div id="faq" className="scroll-mt-28">
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Questions
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900">Common questions</h2>
            </div>
            <div className="max-w-3xl">
              <FaqAccordion items={FAQS} />
            </div>
          </div>

          {/* IOSH notice, and the Approved Centre mark once IOSH has issued it */}
          <div id="about-iosh-managing-safely" className="scroll-mt-28 space-y-6">
            <IoshApprovedCentre />
            <p className="max-w-3xl text-sm leading-relaxed text-slate-500">
              IOSH Managing Safely® is an IOSH course. IOSH is the Institution of Occupational Safety
              and Health. Course content, assessment and certification requirements are set by IOSH.
            </p>
          </div>

          {/* Related */}
          <div className="border-t border-slate-100 pt-8">
            <p className="mb-4 text-sm font-medium text-slate-500">Related:</p>
            <div className="flex flex-wrap gap-3">
              {RELATED.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="rounded-full border border-teal-100 bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-700 transition hover:bg-teal-100"
                >
                  {r.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Enquiry CTA */}
          <Reveal>
            <div
              className="rounded-2xl border p-10 text-center"
              style={{
                background: "linear-gradient(135deg,#060e1f 0%,#0c1f3f 50%,#082218 100%)",
                borderColor: "rgba(14,165,160,0.2)",
              }}
            >
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-teal-400">Enquiries</p>
              <h2 className="mb-4 text-2xl font-extrabold text-white">Enquire about IOSH Managing Safely®</h2>
              <p className="mx-auto mb-7 max-w-xl text-base leading-relaxed text-slate-300">
                Tell us who needs the course and where they work, and we will come back to you with
                the options, availability and pricing for your group.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href={ENQUIRY_HREF}
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white shadow-lg transition hover:opacity-90"
                  style={{ background: "linear-gradient(135deg,#0c1f3f,#0ea5a0)" }}
                >
                  Enquire now &rarr;
                </Link>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-white/15"
                >
                  Call {SITE.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
