import type { Metadata } from "next";
import Link from "next/link";
import ServiceHero from "@/components/ServiceHero";
import EnquiryBand from "@/components/EnquiryBand";
import Reveal from "@/components/Reveal";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { COVERAGE_LINE } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/content-jsonld";

/*
 * Where we work: London and the Home Counties (16 December 2026, SEO phase 1).
 *
 * PRIVATE PREVIEW. noindex, left out of the sitemap and out of every menu until
 * the director approves it. To publish: change `robots` to index, add the route
 * to app/sitemap.ts and lib/page-dates.ts, and link it from the footer and the
 * Fire Safety Consultancy page.
 *
 * One page, not one page per place. The eleven /areas/<place> URLs were
 * removed deliberately (see next.config.mjs) because pages that differ only by
 * a place name are thin and near-duplicate. What is genuinely different from
 * area to area is who regulates the premises, so that is what this page holds.
 * The enforcing authority for each area was taken from that authority's own
 * website on 16 December 2026; recheck before publication.
 *
 * Wording rules: coverage is "London, the Home Counties, and the wider UK by
 * arrangement". No claim about response times, no named clients, no number of
 * assessments carried out, no scheme or accreditation.
 */

const TITLE = "Fire Safety and H&S Consultancy in London and the Home Counties";
const DESCRIPTION =
  "Fire risk assessments and health and safety support across London, Hertfordshire, Essex, Kent, Surrey, Buckinghamshire and Berkshire. Who enforces fire safety where.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/coverage" },
  robots: { index: false, follow: true },
  openGraph: { type: "website", title: TITLE, description: DESCRIPTION, url: "/coverage", images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const AUTHORITIES: { area: string; authority: string; note: string }[] = [
  { area: "Greater London", authority: "London Fire Brigade (London Fire Commissioner)", note: "Enforces the Fire Safety Order across the capital, including the common parts of residential buildings." },
  { area: "Hertfordshire", authority: "Hertfordshire Fire and Rescue Service", note: "Local fire and rescue service and enforcing authority for the Order." },
  { area: "Essex", authority: "Essex County Fire and Rescue Service", note: "Enforces on behalf of the Essex Police, Fire and Crime Commissioner Fire and Rescue Authority." },
  { area: "Kent", authority: "Kent Fire and Rescue Service", note: "Covers Kent and Medway." },
  { area: "Surrey", authority: "Surrey Fire and Rescue Service", note: "Enforces the Order in Surrey and publishes an enforcement policy." },
  { area: "Buckinghamshire", authority: "Buckinghamshire Fire & Rescue Service", note: "Covers Buckinghamshire and Milton Keynes." },
  { area: "Berkshire", authority: "Royal Berkshire Fire and Rescue Service", note: "Enforces on behalf of the Royal Berkshire Fire Authority." },
];

const SERVICES = [
  { label: "Fire risk assessments", href: "/services/fire-safety", text: "PAS 79 assessments for blocks of flats, offices, education and industrial premises." },
  { label: "Fire safety consultancy", href: "/services/fire-safety-consultancy", text: "Advice for landlords, duty holders and Responsible Persons, and training for staff." },
  { label: "Health and safety", href: "/services/health-safety", text: "Risk assessments, audits and policies for businesses, landlords and contractors." },
  { label: "Construction health and safety", href: "/services/construction-health-safety", text: "RAMS and construction phase support for contractors." },
];

const SECTORS = [
  { label: "Residential blocks and HMOs", href: "/sectors/residential-blocks-hmos" },
  { label: "Offices and commercial workplaces", href: "/sectors/offices-commercial-workplaces" },
  { label: "Education", href: "/sectors/education" },
  { label: "Industrial and warehousing", href: "/sectors/industrial-warehousing" },
];

export default function CoveragePage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Where we work" }]} />
      <ServiceHero
        eyebrow="Where we work"
        title="Fire safety and health and safety consultancy in London and the Home Counties"
        body={`We are based in London and work across the capital, Hertfordshire, Essex, Kent, Surrey, Buckinghamshire and Berkshire: ${COVERAGE_LINE}.`}
        crumbs={[{ name: "Home", href: "/" }, { name: "Where we work" }]}
        primaryHref="/contact?utm_source=coverage-page&utm_medium=site&utm_campaign=coverage"
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6">
          <Reveal>
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">One law, several regulators</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-slate-700">
              The Regulatory Reform (Fire Safety) Order 2005 applies in the same way across England, so the duty of the
              Responsible Person does not change when you cross a county boundary. What does change is who may audit
              your premises or serve a notice: in most cases it is the fire and rescue authority for the area. Each
              authority sets its own enforcement policy, and a government review of enforcement found that approaches to
              audit and enforcement vary between authorities. Knowing which one regulates your building helps you read its
              policy, prepare for a visit and ask the right questions.
            </p>
          </Reveal>

          <Reveal delay={60}>
            <h2 className="mt-14 text-2xl font-extrabold text-navy-900 sm:text-3xl">Who enforces fire safety in each area</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-slate-700">
              Taken from each authority&rsquo;s own website. Some premises, such as construction sites and certain
              Crown or defence premises, have a different enforcing authority, and we will say so in the assessment where it
              applies.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[34rem] border-collapse text-left text-[16px]">
                <caption className="sr-only">Fire safety enforcing authorities in London and the Home Counties</caption>
                <thead className="bg-slate-50 text-sm text-slate-600">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Area</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Fire and rescue service</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Worth knowing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {AUTHORITIES.map((a) => (
                    <tr key={a.area}>
                      <th scope="row" className="px-4 py-3 font-semibold text-navy-900">{a.area}</th>
                      <td className="px-4 py-3 text-slate-700">{a.authority}</td>
                      <td className="px-4 py-3 text-slate-600">{a.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <h2 className="mt-14 text-2xl font-extrabold text-navy-900 sm:text-3xl">What we do in these areas</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.href} className="rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="text-lg font-bold text-navy-900">
                    <Link href={s.href} className="hover:underline">{s.label}</Link>
                  </h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-slate-700">{s.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={110}>
            <h2 className="mt-14 text-2xl font-extrabold text-navy-900 sm:text-3xl">Premises we assess</h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {SECTORS.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="inline-flex rounded-full border border-teal-100 bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700 transition hover:bg-teal-100">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={130}>
            <h2 className="mt-14 text-2xl font-extrabold text-navy-900 sm:text-3xl">Outside these areas</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-slate-700">
              We work elsewhere in the UK by arrangement, usually for portfolios and larger projects. Send the postcode,
              what the building is used for and what prompted the enquiry, and we will tell you plainly whether we can help
              and how the visit would work.
            </p>
            <p className="mt-6">
              <Link
                href="/contact?service=fire-risk-assessment&utm_source=coverage-page&utm_medium=site&utm_campaign=coverage"
                className="inline-flex items-center gap-1.5 rounded-full bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
              >
                Send your postcode and building details &rarr;
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <EnquiryBand
        id="enquiry"
        heading="Tell us where your building is"
        body="Give us the address, the use of the building and the reason for your enquiry, and we will confirm whether and how we can help."
        href="/contact?utm_source=coverage-page&utm_medium=site&utm_campaign=coverage"
      />
    </>
  );
}
