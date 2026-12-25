import type { Metadata } from "next";
import { Suspense } from "react";
import ServiceHero from "@/components/ServiceHero";
import ContactForm from "@/components/ContactForm";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import WebsiteQRCode from "@/components/WebsiteQRCode";
import { SITE, CREDENTIALS, COVERAGE_FULL, CTA_PRIMARY_LABEL } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/content-jsonld";

const DESCRIPTION =
  "Contact Lion Risk Management Solutions for fire risk assessments, fire strategies, health and safety audits and Legionella risk assessments. Request a quote.";

export const metadata: Metadata = {
  title: "Contact Fire and Health & Safety Consultants, London",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    title: "Contact",
    description: DESCRIPTION,
    url: "/contact",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact",
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Contact" }]} />
      <ServiceHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
        showCtas={false}
        eyebrow="Contact"
        title="Get in Touch"
        body={[
          "Contact Lion Risk Management Solutions for professional fire risk assessments, fire strategies, health and safety audits, Legionella risk assessments and compliance consultancy.",
          "We provide practical, proportionate solutions tailored to your premises and business requirements.",
          "Contact us to discuss your requirements, obtain a quotation, arrange an appointment or request a demonstration of the Lion RMS Compliance Platform.",
        ]}
      >
        {/*
         * Request a Quote scrolls to the enquiry form below. The Call and
         * WhatsApp buttons stay where they are, in the sticky bar
         * (FloatingContact) on phones, and a phone link is repeated here for
         * larger screens, where that bar is not shown.
         */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#enquiry-form"
            className="inline-flex items-center justify-center rounded-full bg-teal-500 px-7 py-3 text-base font-semibold text-navy-950 shadow-sm transition hover:bg-teal-400"
          >
            {CTA_PRIMARY_LABEL}
          </a>
          <a
            href={SITE.phoneHref}
            className="hidden items-center justify-center rounded-full border border-white/30 px-7 py-3 text-base font-semibold text-white transition hover:bg-white/10 sm:inline-flex"
          >
            Call {SITE.phone}
          </a>
        </div>
      </ServiceHero>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.4fr]">
          {/* Left column: contact info + trust */}
          <div>
            <h2 className="text-xl font-bold text-navy-900">Speak to us directly</h2>
            <p className="mt-2 text-base leading-relaxed text-slate-500">
              Call, WhatsApp or email to discuss your requirements.
            </p>
            <dl className="mt-6 space-y-5 text-base">
              <div>
                <dt className="text-xs font-bold uppercase tracking-widest text-slate-500">Phone</dt>
                <dd className="mt-1">
                  <a href={SITE.phoneHref} className="text-lg font-bold text-teal-700 hover:text-teal-700">
                    {SITE.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-widest text-slate-500">Email</dt>
                <dd className="mt-1">
                  <a href={SITE.emailHref} className="font-semibold text-teal-700 hover:underline">
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-widest text-slate-500">Coverage</dt>
                <dd className="mt-1 text-slate-700">{COVERAGE_FULL}</dd>
              </div>
            </dl>

            {/* Credentials */}
            <div className="mt-8 rounded-2xl border border-slate-100 bg-slate-50 p-6">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">Qualifications</p>
              <div className="flex flex-wrap gap-2">
                {CREDENTIALS.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-navy-700 shadow-sm"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Training & competency support */}
            <div className="mt-5 rounded-2xl border border-teal-100 bg-teal-50 p-6">
              <h3 className="mb-2 text-sm font-bold text-navy-900">Training &amp; competency support</h3>
              <p className="text-sm text-slate-600">
                Fire warden, fire awareness and health &amp; safety training, plus Responsible Person
                and competency support. Use the form to speak to us about training and competency
                support for your team.
              </p>
            </div>

            {/*
             * Contact page only for now. The component is reusable and takes a
             * className so it can be placed elsewhere later, but it is
             * deliberately NOT in the sitewide footer yet — that needs separate
             * approval.
             */}
            <WebsiteQRCode className="mt-5" />
          </div>

          {/* Right column: form */}
          <div id="enquiry-form" className="scroll-mt-28 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="mb-1 text-xl font-bold text-navy-900">Send us a message</h2>
            <p className="mb-6 text-sm text-slate-500">Tell us about your premises or project and we will be in touch to discuss your requirements.</p>
            <Suspense
              fallback={
                <p className="text-sm text-slate-500">
                  Loading form… If it does not appear, email{" "}
                  <a href={SITE.emailHref} className="font-semibold text-teal-700 underline underline-offset-2">{SITE.email}</a>{" "}
                  or call{" "}
                  <a href={SITE.phoneHref} className="font-semibold text-teal-700 underline underline-offset-2">{SITE.phone}</a>.
                </p>
              }
            >
              <ContactForm />
            </Suspense>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-5 text-xs font-semibold text-slate-500">
              <span>MIFireE</span>
              <span aria-hidden>&middot;</span>
              <span>CMIOSH Chartered</span>
              <span aria-hidden>&middot;</span>
              <span>PI Insured</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
