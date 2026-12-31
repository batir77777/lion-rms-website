import type { Metadata } from "next";
import Link from "next/link";
import ServiceHero from "@/components/ServiceHero";
import EnquiryBand from "@/components/EnquiryBand";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqAccordion from "@/components/FaqAccordion";
import { DEFAULT_OG_IMAGE, buildFaqPageSchema } from "@/lib/content-jsonld";
import { ASSESSMENT_PRICES, PRICES_PATH, getAssessmentPrice, priceWithVat } from "@/lib/prices";

/*
 * Prices (31 December 2026). The figures and the rules for showing them are in
 * lib/prices.ts. Do not name or criticise other companies here, and do not
 * promise a visit date, a report date or a discount.
 */
const FIRE = getAssessmentPrice("fire")!;
const TITLE = "Fire Risk Assessment Cost in London: Our Prices";
const DESCRIPTION = `Fire risk assessments from £${FIRE.from} plus VAT in London and the Home Counties. See our starting prices, what changes the cost and what is included.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PRICES_PATH },
  openGraph: { type: "website", title: TITLE, description: DESCRIPTION, url: PRICES_PATH, images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
};

const CHANGES = [
  { name: "Size and floors", desc: "A one-room shop takes less time than an office on four floors." },
  { name: "How the building is used", desc: "Places where people sleep, such as HMOs and hotels, need a closer look than a small office." },
  { name: "Who uses it", desc: "Children, older people and anyone who needs help to get out change what has to be checked." },
  { name: "The layout", desc: "Long escape routes, basements, plant rooms and several separate areas add time." },
  { name: "The water system", desc: "For Legionella, the number of tanks, heaters and taps matters more than the floor area." },
  { name: "What you need covered", desc: "One building or several, one assessment or more, and the type of assessment your building needs." },
];

const INCLUDED = [
  "A visit to your premises by a qualified assessor",
  "A written report in plain English",
  "Clear actions, with the most important first",
  "Answers to your questions about the report",
];

const ASK = [
  "Will someone visit the building in person?",
  "What size and type of building does the price cover?",
  "Is the written report included?",
  "Are VAT and travel included, or extra?",
  "Who will do the assessment, and what are their qualifications?",
];

const TELL = [
  "The address and the type of building",
  "The number of floors, and the rough size if you know it",
  "What it is used for, and whether anyone sleeps there",
  "Which assessments you need. If you are not sure, tell us why you are asking",
];

const FAQS = [
  { q: "How much does a fire risk assessment cost?", a: `Our fire risk assessments start from £${FIRE.from} plus VAT, which is £${priceWithVat(FIRE.from)} including VAT. That is for small, simple premises. Larger buildings, and buildings where people sleep, cost more because they take longer to assess.` },
  { q: "Why do you say \"from\"?", a: "Because every building is different. A small shop and a block of flats need very different amounts of work. Tell us about yours and we will give you a clear, fixed-fee quote before you decide." },
  { q: "Do the prices include VAT?", a: "We show both. The first price is before VAT and the price in brackets includes VAT at 20%." },
  { q: "Can you do more than one assessment for the same building?", a: "Yes. We can look at fire safety, health and safety and Legionella for the same building. Tell us which ones you need and we will quote for them together." },
  { q: "Does the price include repairs or other work?", a: "No. The assessment tells you what needs to be done. We do not carry out the repairs, or any water sampling or cleaning, so our advice does not depend on selling you that work." },
  { q: "Which areas do you cover?", a: "London and the Home Counties. If your building is further away, ask us and we will tell you if we can help." },
];

const h2 = "text-2xl font-extrabold text-navy-900 sm:text-3xl";
const para = "text-[17px] leading-relaxed text-slate-700";

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className={`mt-5 space-y-2.5 ${para}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span aria-hidden className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-teal-500" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PricesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqPageSchema(FAQS)) }} />
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Prices" }]} />
      <ServiceHero
        eyebrow="Prices"
        title="What does a fire risk assessment cost in London?"
        body={`Ours start from £${FIRE.from} plus VAT for small, simple premises. Below are our starting prices for fire, health and safety and Legionella risk assessments, and what can change them.`}
        crumbs={[{ name: "Home", href: "/" }, { name: "Prices" }]}
        accent
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-6">
          <div id="starting-prices" className="scroll-mt-28">
            <h2 className={h2}>Our starting prices</h2>
            <p className={`mt-3 max-w-2xl ${para}`}>These are for small, simple premises. The final price depends on your premises and what needs to be assessed.</p>
            <div className="mt-7 grid gap-6 lg:grid-cols-3">
              {ASSESSMENT_PRICES.map((p) => (
                <div key={p.id} className="flex h-full flex-col rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                  <h3 className="text-xl font-bold leading-snug text-navy-900">{p.name}</h3>
                  <p className="mt-4 text-navy-900">
                    <span className="text-lg font-semibold">From </span>
                    <span className="text-4xl font-extrabold">£{p.from}</span>
                    <span className="text-lg font-semibold"> plus VAT</span>
                  </p>
                  <p className="mt-1 text-base text-slate-700">(£{priceWithVat(p.from)} including VAT)</p>
                  <p className="mt-4 font-semibold text-teal-800">{p.who}</p>
                  <div className="mb-6"><Ticks items={p.covers} /></div>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-100 pt-5">
                    <Link href={p.enquiryHref} aria-label={`Get a quote: ${p.name}`} className="inline-flex min-h-11 items-center rounded-full bg-teal-700 px-6 py-2.5 text-base font-bold text-white transition hover:bg-teal-800">Get a quote</Link>
                    <Link href={p.href} aria-label={`More about this service: ${p.name}`} className="inline-flex min-h-11 items-center text-base font-bold text-teal-800 underline decoration-teal-800/30 underline-offset-4 hover:decoration-teal-800">More about this</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="what-changes-the-price" className="scroll-mt-28">
            <h2 className={h2}>What changes the price</h2>
            <p className={`mt-3 max-w-2xl ${para}`}>The price depends on how long the visit and the report take. These things matter most.</p>
            <dl className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {CHANGES.map((c) => (
                <div key={c.name} className="border-l-4 border-teal-500 pl-4">
                  <dt className="text-lg font-bold text-navy-900">{c.name}</dt>
                  <dd className={`mt-1 ${para}`}>{c.desc}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            <div id="what-is-included" className="scroll-mt-28">
              <h2 className={h2}>What you get</h2>
              <Ticks items={INCLUDED} />
            </div>
            <div id="compare-quotes" className="scroll-mt-28">
              <h2 className={h2}>What to ask when you compare quotes</h2>
              <p className={`mt-3 ${para}`}>A low price can be fine for a very small home or shop. Check what it covers first.</p>
              <Ticks items={ASK} />
            </div>
          </div>

          <div id="get-a-quote" className="scroll-mt-28 max-w-3xl">
            <h2 className={h2}>How to get an exact price</h2>
            <p className={`mt-3 ${para}`}>Send us a short message with:</p>
            <Ticks items={TELL} />
          </div>

          <div id="faq" className="scroll-mt-28 max-w-3xl">
            <h2 className={`${h2} mb-6`}>Common questions</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>

      <EnquiryBand
        id="enquiry"
        heading="Ask for a quote"
        body="Tell us about your premises and we will give you a clear, fixed-fee quote before you decide."
      />
    </>
  );
}
