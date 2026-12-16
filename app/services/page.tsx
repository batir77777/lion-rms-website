import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ServiceHero from "@/components/ServiceHero";
import EnquiryBand from "@/components/EnquiryBand";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceCheckCTA from "@/components/ServiceCheckCTA";
import ProcessSteps from "@/components/ProcessSteps";
import { SERVICES_IN_DISPLAY_ORDER, SERVICE_CARD_IMAGES, WHAT_CLIENTS_RECEIVE } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/content-jsonld";

export const metadata: Metadata = {
  title: "Fire Safety and Health & Safety Services in London",
  description:
    "Health & safety, construction safety, audits, training, fire risk assessments, fire strategies and fire engineering from Lion RMS in London.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    title: "Services",
    description: "Health & safety, construction safety, audits, training, fire risk assessments, fire strategies and fire engineering from Lion RMS in London.",
    url: "/services",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services",
    description: "Health & safety, construction safety, audits, training, fire risk assessments, fire strategies and fire engineering from Lion RMS in London.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Services" }]} />
      <ServiceHero
        eyebrow="Services"
        title="Fire engineering, health & safety and fire risk assessment services"
        body="Health & safety consultancy, construction health & safety and CDM advisory, independent inspections and audits, manufacturing and industrial safety, training, fire risk assessments, fire strategies and fire engineering — practical, proportionate advice for landlords, managing agents, businesses, contractors and developers."
        crumbs={[{ name: "Home", href: "/" }, { name: "Services" }]}
      />

      <section className="bg-white py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_IN_DISPLAY_ORDER.map((cat, i) => {
              const img = SERVICE_CARD_IMAGES[cat.slug];
              return (
                <Link
                  key={cat.slug}
                  href={`/services/${cat.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-lg"
                >
                  {img && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(min-width:1024px) 384px, (min-width:640px) 50vw, 100vw"
                        quality={75}
                        loading={i < 3 ? "eager" : "lazy"}
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        style={{ objectPosition: img.position ?? "50% 50%" }}
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                      {cat.eyebrow}
                    </p>
                    <h2 className="text-xl font-bold leading-snug text-navy-900">{cat.title}</h2>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-700">{cat.short}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-all group-hover:gap-2.5">
                      View details
                      <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden>
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Also available: a standalone service page that is not a SERVICE_CATEGORIES entry */}
          <Link
            href="/services/legionella-risk-assessment"
            className="group mt-6 grid overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-lg md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900 md:aspect-auto md:min-h-[220px]">
              <Image
                src="/img/home/legionella.jpg"
                alt="Boiler and pipework in a plant room"
                fill
                sizes="(min-width:768px) 40vw, 100vw"
                quality={75}
                loading="lazy"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col justify-center gap-2 p-5 sm:p-8">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Also Available
              </p>
              <h2 className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl">Legionella Risk Assessment</h2>
              <p className="max-w-2xl text-[15px] leading-relaxed text-slate-700">
                Legionella risk assessments of domestic hot and cold water systems in residential, commercial and workplace premises,
                to HSE L8 and HSG274. Assessment and advice only.
              </p>
              <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-all group-hover:gap-2.5">
                View details
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </Link>

          {/* Compliance Check promo */}
          <div className="mt-12">
            <ServiceCheckCTA />
          </div>
        </div>
      </section>

      {/* ── WHAT CLIENTS RECEIVE ── moved from the homepage, 16 December 2026 */}
      <section className="border-t border-slate-100 bg-white py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">Practical deliverables, not just a report</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHAT_CLIENTS_RECEIVE.map((w) => (
              <div key={w.title} className="rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h3 className="text-lg font-bold text-navy-900">{w.title}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-slate-700">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps />

      <EnquiryBand
        id="enquiry"
        heading="Assessment to ongoing compliance — one consultancy"
        body="Every assessment we deliver feeds into ongoing compliance management: actions tracked to completion, review dates scheduled, and your documentation kept audit-ready. No gaps, no handoffs."
      />
    </>
  );
}
