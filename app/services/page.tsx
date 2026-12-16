import type { Metadata } from "next";
import Link from "next/link";
import PhotoHero from "@/components/PhotoHero";
import Reveal from "@/components/Reveal";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceCheckCTA from "@/components/ServiceCheckCTA";
import ProcessTimeline from "@/components/ProcessTimeline";
import { SERVICES_IN_DISPLAY_ORDER, WHAT_CLIENTS_RECEIVE, CTA_PRIMARY_LABEL, CTA_SECONDARY_LABEL, CTA_SECONDARY_HREF } from "@/lib/site";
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
      <PhotoHero
        eyebrow="Services"
        title="Fire engineering, health & safety and fire risk assessment services"
        body="Health & safety consultancy, construction health & safety and CDM advisory, independent inspections and audits, manufacturing and industrial safety, training, fire risk assessments, fire strategies and fire engineering — practical, proportionate advice for landlords, managing agents, businesses, contractors and developers."
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-7 md:grid-cols-3">
            {SERVICES_IN_DISPLAY_ORDER.map((cat, i) => (
              <Reveal key={cat.slug} delay={i * 70}>
                <Link
                  href={`/services/${cat.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-xl"
                >
                  <p className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                    {cat.eyebrow}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-navy-900 leading-snug group-hover:text-navy-800">
                    {cat.title}
                  </h2>
                  <p className="mt-4 flex-1 text-base leading-relaxed text-slate-500">
                    {cat.short}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 group-hover:gap-2.5 transition-all">
                    View details
                    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden>
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Also available: a standalone service page that is not a SERVICE_CATEGORIES entry */}
          <Reveal>
            <Link
              href="/services/legionella-risk-assessment"
              className="group mt-7 flex flex-col gap-2 rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-xl sm:flex-row sm:items-center sm:justify-between sm:gap-8"
            >
              <div>
                <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                  Also Available
                </p>
                <h2 className="text-2xl font-bold text-navy-900 leading-snug group-hover:text-navy-800">
                  Legionella Risk Assessment
                </h2>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-500">
                  Legionella risk assessments of domestic hot and cold water systems in residential, commercial and workplace premises,
                  to HSE L8 and HSG274. Assessment and advice only.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-teal-700 transition-all group-hover:gap-2.5">
                View details
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          </Reveal>

          {/* Compliance Check promo */}
          <div className="mt-16">
            <ServiceCheckCTA />
          </div>

          {/* Compliance CTA */}
          <Reveal>
            <div
              className="mt-8 rounded-2xl border p-8 text-center"
              style={{
                background: "linear-gradient(135deg,#060e1f 0%,#0c1f3f 50%,#082218 100%)",
                borderColor: "rgba(14,165,160,0.2)",
              }}
            >
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-teal-400">
                Ongoing Compliance
              </p>
              <h3 className="mb-4 text-2xl font-extrabold text-white">
                Assessment to ongoing compliance — one consultancy
              </h3>
              <p className="mx-auto mb-6 max-w-xl text-base text-slate-400 leading-relaxed">
                Every assessment we deliver feeds into ongoing compliance management:
                actions tracked to completion, review dates scheduled, and your
                documentation kept audit-ready. No gaps, no handoffs.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-white shadow-lg transition hover:opacity-90"
                  style={{ background: "linear-gradient(135deg,#0c1f3f,#0ea5a0)" }}
                >
                  {CTA_PRIMARY_LABEL} &rarr;
                </Link>
                <Link
                  href={CTA_SECONDARY_HREF}
                  className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-white/15"
                >
                  {CTA_SECONDARY_LABEL}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Assessment Process — reused, unmodified component */}
      {/* ── WHAT CLIENTS RECEIVE ── moved from the homepage, 16 December 2026 */}
      <section className="border-t border-slate-100 bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">Practical deliverables, not just a report</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHAT_CLIENTS_RECEIVE.map((w) => (
              <div key={w.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="text-base font-bold text-slate-800">{w.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline />
    </>
  );
}
