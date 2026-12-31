import type { Metadata } from "next";
import Link from "next/link";
import ServiceHero from "@/components/ServiceHero";
import EnquiryBand from "@/components/EnquiryBand";
import PriceNote from "@/components/PriceNote";
import AtAGlance from "@/components/AtAGlance";
import Reveal from "@/components/Reveal";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqAccordion from "@/components/FaqAccordion";
import VideoSection from "@/components/VideoSection";
import { getExplainerVideo, videoGuidePath } from "@/lib/videos";
import { SITE, SITE_URL, COVERAGE_COUNTIES, COVERAGE_LINE } from "@/lib/site";
import { DEFAULT_OG_IMAGE, buildFaqPageSchema, buildVideoObjectSchema } from "@/lib/content-jsonld";

/*
 * Legionella Risk Assessment: a dedicated service page.
 *
 * Added on the director's instruction of 14 December 2026. DRAFT for his
 * review: it is not to be merged or deployed without his approval.
 *
 * Copy discipline. This page may state ONLY:
 *   - that Lion RMS carries out Legionella risk assessments of domestic hot
 *     and cold water systems in residential, commercial and workplace
 *     premises, as an assessment and advice service;
 *   - nothing about anyone's qualifications, certificates, refresher
 *     training or expiry dates. On the director's instruction of 14 December
 *     2026 the page presents Legionella risk assessment as a professional
 *     service provided by Lion Risk Management Solutions Ltd, and no personal
 *     qualification or certificate claim is made;
 *   - what HSE publishes in L8 (the Approved Code of Practice, fourth edition,
 *     2013) and HSG274 Part 2 (second edition, 2024).
 *
 * It must NOT state or imply: insurance cover, UKAS or ISO 17020 status,
 * scheme or trade-body membership, sampling or laboratory services,
 * temperature-monitoring programmes, flushing, disinfection, descaling, tank
 * cleaning or any remedial or water-treatment work, cooling-tower or
 * evaporative-system assessment, or any turnaround time. The starting price comes from lib/prices.ts.
 *
 * Before publication the director confirms: the insurance position and the
 * service scope in the list above.
 */

const PATH = "/services/legionella-risk-assessment";
const URL = `${SITE_URL}${PATH}`;
const ENQUIRY_HREF = "/contact?service=legionella-risk-assessment";
const TITLE = "Legionella Risk Assessment";
const META_TITLE = "Legionella Risk Assessment London & Home Counties";
const META_DESCRIPTION =
  "Legionella risk assessments of domestic hot and cold water systems in residential, commercial and workplace premises. London and the Home Counties.";

export const metadata: Metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: PATH,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

const WHO = [
  {
    name: "Landlords and managing agents",
    desc: "People who let or manage residential property, where the person in control of the premises has to understand and control the risk from the water system.",
  },
  {
    name: "Employers and businesses",
    desc: "Organisations whose workplace has a hot and cold water system, from an office or shop to a small industrial unit.",
  },
  {
    name: "Duty holders for shared buildings",
    desc: "Those responsible for blocks, mixed-use buildings and shared water services, where a single assessment has to cover more than one user.",
  },
];

const ASSESS = [
  {
    name: "Water supply and storage",
    desc: "How water enters the building and whether it is stored, including cold water tanks, their condition and their protection.",
  },
  {
    name: "Hot water generation and distribution",
    desc: "The type of heater or cylinder, how hot water is distributed and returned, and whether the arrangements keep hot water hot and cold water cold.",
  },
  {
    name: "Outlets, showers and low-use points",
    desc: "Taps, showers and any outlets used rarely, where water can stand still. Shower heads and hoses are looked at because they produce spray.",
  },
  {
    name: "Pipework, dead legs and changes",
    desc: "Redundant or capped pipework, long unused runs and alterations to the system that may allow water to stagnate.",
  },
  {
    name: "Who is exposed",
    desc: "How the building is used and who uses the water, including anyone more vulnerable to infection.",
  },
  {
    name: "Existing management",
    desc: "Who is responsible, what is already done to keep water moving and at the right temperature, and what is recorded.",
  },
];

const DELIVERABLE = [
  {
    name: "A written risk assessment",
    desc: "A clear report of the water system as found, the risks identified and the reasoning behind each.",
  },
  {
    name: "Prioritised recommendations",
    desc: "Actions ranked so that you can see what to deal with first, with the control measures needed to keep the risk low.",
  },
  {
    name: "A recommended review date",
    desc: "L8 expects the assessment to be reviewed regularly and whenever it may no longer be valid. We state when we recommend that review.",
  },
];

const FAQS = [
  {
    q: "Do I need a Legionella risk assessment for a rented home?",
    a: "HSE says that anyone responsible for a water system, including a landlord, must understand and control the risk from legionella. For many simple domestic systems the assessment can be straightforward, and HSE states that sampling is not usually needed. We can tell you what is proportionate for your property.",
  },
  {
    q: "Do you take water samples or test for legionella?",
    a: "No. Our service is the risk assessment and written advice. HSE states that testing or sampling for legionella is not usually required for domestic hot and cold water systems and is needed only in specific circumstances.",
  },
  {
    q: "Do you carry out flushing, cleaning or other remedial work?",
    a: "No. We assess and advise. We do not carry out flushing, disinfection, descaling, tank cleaning or other remedial or water-treatment work, and we do not run temperature-monitoring programmes. Where the assessment identifies work, you or your contractor carry it out.",
  },
  {
    q: "What guidance do you assess against?",
    a: "The HSE Approved Code of Practice L8, Legionnaires' disease: The control of legionella bacteria in water systems, and the HSE technical guidance HSG274 Part 2, which covers hot and cold water systems.",
  },
  {
    q: "Which systems does the service cover?",
    a: "Domestic hot and cold water systems in residential, commercial and workplace premises. It does not cover cooling towers, evaporative condensers, spa pools or other specialist systems.",
  },
  {
    q: "Who carries out the assessment?",
    a: "Lion Risk Management Solutions Ltd provides the service as part of its health and safety consultancy. We assess and advise; we do not carry out sampling or remedial work.",
  },
];

const RELATED = [
  { label: "Legionella awareness training online", href: "/training/online-courses/legionella-awareness-training" },
  { label: "Health & safety consultancy", href: "/services/health-safety" },
  { label: "Fire risk assessments in London", href: "/services/fire-safety" },
  { label: "Residential blocks and HMOs", href: "/sectors/residential-blocks-hmos" },
  { label: "Compliance management", href: "/services/compliance-support" },
];

export default function LegionellaRiskAssessmentPage() {
  // The explainer video is registered in lib/videos.ts under "legionella-what-is" and names this page there (servicePath),
  // so the Knowledge Centre video guide links back here.
  const video = getExplainerVideo("legionella-what-is");
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: TITLE,
    serviceType: "Legionella risk assessment of domestic hot and cold water systems",
    description: META_DESCRIPTION,
    url: URL,
    provider: { "@type": "Organization", name: SITE.name, url: SITE_URL },
    areaServed: [
      { "@type": "City", name: "London" },
      ...COVERAGE_COUNTIES.map((c) => ({ "@type": "AdministrativeArea", name: c })),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqPageSchema(FAQS)) }}
      />
      {video && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              buildVideoObjectSchema({
                name: video.title,
                description: video.description,
                thumbnailPaths: [video.thumbnail, video.ogImage],
                contentPath: video.mp4,
                uploadDate: video.uploadDate,
                durationSeconds: video.durationSeconds,
                transcript: video.transcript,
              })
            ),
          }}
        />
      )}
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: TITLE },
        ]}
      />

      <ServiceHero
        eyebrow="Health & Safety"
        title="Legionella Risk Assessment"
        body={[
          "Legionella risk assessments of domestic hot and cold water systems in residential, commercial and workplace premises, in London and the Home Counties.",
          "We assess and advise; we do not carry out sampling or remedial work.",
        ]}
        image="/img/services/hero-legionella.jpg"
        imageAlt="Dimly lit building plant room with pipework, valves and a large boiler"
        position="55% 40%"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: TITLE },
        ]}
        primaryHref={ENQUIRY_HREF}
        primaryLabel="Request a Legionella risk assessment"
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-6">
          {/* What it is */}
          <div id="overview" className="scroll-mt-28">
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Overview
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">What a Legionella risk assessment is</h2>
            </div>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
            <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-slate-700">
              <p>
                Legionnaires&apos; disease is a potentially fatal form of pneumonia caused by breathing in
                small droplets of water that contain legionella bacteria. HSE explains that man-made hot
                and cold water systems can provide the conditions in which the bacteria grow.
              </p>
              <p>
                A Legionella risk assessment looks at your water system, identifies whether and where
                the risk of exposure arises, and sets out what you need to do to control it. For most
                domestic hot and cold water systems, HSE describes temperature control as the most
                reliable approach: keep hot water hot, keep cold water cold and keep it moving.
              </p>
            </div>
            <AtAGlance
              href={ENQUIRY_HREF}
              label="Request a Legionella risk assessment"
              rows={[
                { label: "Systems covered", value: "Domestic hot and cold water systems in residential, commercial and workplace premises" },
                { label: "Guidance", value: "HSE Approved Code of Practice L8 and HSG274 Part 2" },
                { label: "Service", value: "Risk assessment and written advice only" },
                { label: "Area covered", value: COVERAGE_LINE },
              ]}
            />
            </div>
          </div>

          <PriceNote id="legionella" />

          {/* Who */}
          <div id="who-it-is-for" className="scroll-mt-28">
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Who it is for
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Who needs a Legionella risk assessment</h2>
              <p className="mt-3 text-[17px] leading-relaxed text-slate-700">
                The duty sits with whoever is responsible for the premises and its water system.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {WHO.map((w, i) => (
                <Reveal key={w.name} delay={i * 50}>
                  <div className="h-full rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7 transition hover:border-teal-200 hover:shadow-md">
                    <h3 className="mb-2 text-xl font-bold leading-snug text-navy-900">{w.name}</h3>
                    <p className="text-[17px] leading-relaxed text-slate-700">{w.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* What we assess */}
          <div id="what-we-assess" className="scroll-mt-28">
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Scope
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">What we assess</h2>
              <p className="mt-3 text-[17px] leading-relaxed text-slate-700">
                Domestic hot and cold water systems in residential, commercial and workplace premises.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ASSESS.map((a, i) => (
                <Reveal key={a.name} delay={i * 50}>
                  <div className="h-full rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7 transition hover:border-teal-200 hover:shadow-md">
                    <h3 className="mb-2 text-xl font-bold leading-snug text-navy-900">{a.name}</h3>
                    <p className="text-[17px] leading-relaxed text-slate-700">{a.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* What you receive */}
          <div id="what-you-receive" className="scroll-mt-28">
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Outcome
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">What you receive</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {DELIVERABLE.map((d, i) => (
                <Reveal key={d.name} delay={i * 50}>
                  <div className="h-full rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7 transition hover:border-teal-200 hover:shadow-md">
                    <h3 className="mb-2 text-xl font-bold leading-snug text-navy-900">{d.name}</h3>
                    <p className="text-[17px] leading-relaxed text-slate-700">{d.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Guidance and limits */}
          <div id="guidance-and-limits" className="scroll-mt-28">
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Guidance and limits
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">The guidance we work to, and what we do not do</h2>
            </div>
            <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-slate-700">
              <p>
                We assess against the HSE Approved Code of Practice <strong>L8</strong>,{" "}
                <em>Legionnaires&apos; disease: The control of legionella bacteria in water systems</em>,
                and the HSE technical guidance <strong>HSG274 Part 2</strong>, which covers hot and cold
                water systems. Both are published by HSE at{" "}
                <a
                  href="https://www.hse.gov.uk/legionnaires/"
                  className="font-medium text-teal-700 underline underline-offset-2 hover:text-teal-800"
                >
                  hse.gov.uk/legionnaires
                </a>
                .
              </p>
              <p>
                This is an assessment and advice service. We do not take water samples, run
                temperature-monitoring programmes, or carry out flushing, disinfection, descaling, tank
                cleaning or any other remedial or water-treatment work. The service does not cover
                cooling towers, evaporative condensers, spa pools or other specialist systems.
              </p>
            </div>
          </div>

          {/* Explainer video, transcript, knowledge check and enquiry options. See components/VideoSection.tsx. */}
          {video && (
            <VideoSection video={video} quoteHref={ENQUIRY_HREF} watchHref={videoGuidePath(video)} />
          )}

          {/* FAQ */}
          <div id="faq" className="scroll-mt-28">
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Questions
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Common questions</h2>
            </div>
            <div className="max-w-3xl">
              <FaqAccordion items={FAQS} />
            </div>
          </div>

          {/* Related */}
          <div id="related" className="scroll-mt-28">
            <h2 className="mb-4 text-lg font-bold text-navy-900">Related</h2>
            <ul className="flex flex-wrap gap-3">
              {RELATED.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-teal-200 hover:text-teal-700"
                  >
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <EnquiryBand
        id="enquiry"
        heading="Ask about a Legionella risk assessment"
        body="Tell us about the property or premises and its water system and we will confirm what the assessment involves. You see the price before you decide."
        href={ENQUIRY_HREF}
        label="Request a Legionella risk assessment"
      />
    </>
  );
}
