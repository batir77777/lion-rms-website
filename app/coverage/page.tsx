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
 * Approved by the director on 17 December 2026 on condition that the page
 * reflects service coverage only and never implies local offices, and that the
 * enforcing-authority facts and exceptions were verified first. Indexable,
 * listed in the sitemap, linked from the Fire Safety Consultancy page. It is
 * not in the footer: a footer link changes the recorded hash of every authored
 * page, so that is a separate decision.
 *
 * One page, not one page per place. The eleven /areas/<place> URLs were
 * removed deliberately (see next.config.mjs) because pages that differ only by
 * a place name are thin and near-duplicate. What is genuinely different from
 * area to area is who regulates the premises, so that is what this page holds.
 * The enforcing authority for each area was taken from that authority's own
 * website, and the exceptions from article 25 of the Fire Safety Order, on
 * 17 December 2026. Recheck each name if an authority is renamed or merged.
 *
 * "Home Counties" has no legal definition; the page says which counties it
 * means. Wording rules: coverage is "London, the Home Counties, and the wider UK by
 * arrangement". No claim about response times, no named clients, no number of
 * assessments carried out, no scheme or accreditation.
 */

const TITLE = "Where We Work: London and the Home Counties";
const DESCRIPTION =
  "Fire risk assessments and health and safety support across London and the Home Counties, with who enforces fire safety in each county.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/coverage" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", title: TITLE, description: DESCRIPTION, url: "/coverage", images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const AUTHORITIES: { area: string; authority: string; note: string }[] = [
  { area: "Greater London", authority: "London Fire Brigade (London Fire Commissioner)", note: "Enforces the Fire Safety Order across the capital. Local councils also have housing powers over rented homes." },
  { area: "Hertfordshire", authority: "Hertfordshire Fire and Rescue Service", note: "Names itself as the enforcing authority for the Order." },
  { area: "Essex", authority: "Essex County Fire and Rescue Service", note: "Serves enforcement notices under the Order and keeps a public enforcement register." },
  { area: "Kent", authority: "Kent Fire and Rescue Service", note: "Acts for the Kent and Medway Fire and Rescue Authority, so it covers Kent and Medway." },
  { area: "Surrey", authority: "Surrey Fire and Rescue Service", note: "Enforces fire safety law in Surrey, including the Fire Safety Order." },
  { area: "Buckinghamshire", authority: "Buckinghamshire Fire & Rescue Service", note: "Its Business Safety Team covers Buckinghamshire and Milton Keynes." },
  { area: "Berkshire", authority: "Royal Berkshire Fire and Rescue Service", note: "Enforces on behalf of the Royal Berkshire Fire Authority." },
];

/** Article 25 of the Fire Safety Order: the cases where it is not the fire and rescue authority. */
const EXCEPTIONS = [
  { who: "Health and Safety Executive", where: "workplaces on construction sites, and ships under construction or repair where people other than the crew work on them" },
  { who: "Office for Nuclear Regulation", where: "premises that need a nuclear site licence, and construction sites where it is responsible" },
  { who: "The Ministry of Defence fire service", where: "premises used only by the armed forces or by visiting forces" },
  { who: "The local council", where: "sports grounds that need a safety certificate, and regulated stands at sports grounds" },
  { who: "Fire inspectors appointed under the Order", where: "premises owned or occupied by the Crown, and prisons and some detention premises" },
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
        body={`We cover ${COVERAGE_LINE}. The counties are Hertfordshire, Essex, Kent, Surrey, Buckinghamshire and Berkshire. These are areas we cover and visit, not office locations.`}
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
              Taken from each authority&rsquo;s own website and checked on 17 December 2026. &ldquo;Home Counties&rdquo; has
              no legal definition, so these are the six counties we mean, plus London.
            </p>
            {/*
              On a narrow screen the table scrolls sideways. A scrollable region
              must be reachable from the keyboard, so it is focusable, named and
              given a visible focus ring (axe: scrollable-region-focusable).
            */}
            <div
              role="region"
              aria-label="Fire and rescue services by area (scrolls sideways on small screens)"
              tabIndex={0}
              className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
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

          <Reveal delay={75}>
            <h2 className="mt-14 text-2xl font-extrabold text-navy-900 sm:text-3xl">When it is not the fire and rescue service</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-slate-700">
              Article 25 of the Order makes the fire and rescue authority the enforcing authority unless one of these
              applies:
            </p>
            <ul className="mt-5 space-y-3 text-[16px] leading-relaxed text-slate-700">
              {EXCEPTIONS.map((e) => (
                <li key={e.who} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                  <span className="font-semibold text-navy-900">{e.who}:</span> {e.where}.
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-xl font-bold text-navy-900">Rented homes and blocks of flats</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-slate-700">
              The Order does not apply inside a private dwelling, but it does cover the common parts of a block of flats.
              Separately, the local council is the housing authority under the Housing Act 2004 and can act on fire
              hazards in houses in multiple occupation and in the common parts of flats. It must consult the fire and
              rescue authority before taking certain action. If you manage rented housing, you may deal with both.
            </p>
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
              and how the visit would work. Assessments are carried out on site, at your premises.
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
