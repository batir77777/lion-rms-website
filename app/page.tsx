import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ComplianceCheckBand from "@/components/ComplianceCheckBand";
import OnlineCourseCards from "@/components/OnlineCourseCards";
import PlatformHomeSection from "@/components/PlatformHomeSection";
import { SECTORS, CTA_PRIMARY_LABEL, CTA_SECONDARY_LABEL, CTA_SECONDARY_HREF, HOMEPAGE_SERVICE_CLUSTERS, HOMEPAGE_FEATURED_SERVICES, SITE } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/content-jsonld";

// Homepage metadata (repositioning PR2, August 2026) — rebalanced from the
// old fire-first, three-noun title/description to name both co-equal
// disciplines explicitly. This is a homepage-only change: the root layout's
// default metadata in app/layout.tsx, used by every other page, is untouched
// (out of scope for PR2 — see the "sitewide metadata" note agreed for this
// PR; a candidate for PR8's SEO/consolidation pass).
/*
 * Homepage repositioning, 1 November 2026. Health & safety leads the title
 * and description, because that is what the practice is now positioned on.
 *
 * "Fire risk assessments" is kept IN the title, not dropped to the body.
 * It is the strongest commercial term on the site, the old title did not
 * contain it, and the new H1 does — so this change gains that keyword
 * rather than risking it. Every other fire term the old description carried
 * is still present below.
 *
 * The canonical stays "/", and the three title strings stay identical:
 * tests/site-quality.test.mjs asserts twitter:title === og:title.
 * app/layout.tsx's sitewide defaults are deliberately untouched.
 */
const HOME_TITLE = "Health & Safety and Fire Risk Assessments, London | Lion RMS";
const HOME_DESCRIPTION =
  "Health & safety, construction and fire risk assessments, London and Home Counties, with a digital compliance platform. Led by Batir Turakulov CMIOSH MIFireE.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "/",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

// Every service card that is not one of the six featured above keeps a text
// link, so no service page loses its homepage link.
const FEATURED_HREFS = new Set(HOMEPAGE_FEATURED_SERVICES.map((f) => f.href));
const MORE_SERVICES = HOMEPAGE_SERVICE_CLUSTERS.flatMap((c) => c.cards).filter(
  (c) => !FEATURED_HREFS.has(c.href) && c.href !== "/services/legionella-risk-assessment",
);

export default function HomePage() {
  return (
    <div className="bg-white text-slate-800">

      {/*
        ── HERO ── Redesigned 16 December 2026 (director-approved preview:
        Concept A photography with Concept B typography). The H1 text is
        unchanged on purpose, because it carries the page's strongest terms;
        only the presentation moved. Coverage wording follows the standing
        rule in lib/site.ts. The hero photograph is a free-licence Unsplash
        image recorded in public/img/IMAGE-CREDITS.md.
      */}
      <section className="relative isolate overflow-hidden" style={{ background: "#0c1f3f" }}>
        <Image
          src="/img/home/hero-london-mansion-block.jpg"
          alt="Red-brick London mansion block rising against a deep blue sky"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
          style={{ objectPosition: "50% 38%" }}
        />
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "linear-gradient(90deg, rgba(12,31,63,0.94) 0%, rgba(12,31,63,0.78) 40%, rgba(12,31,63,0.18) 80%)" }}
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[560px] w-full max-w-7xl flex-col justify-center px-5 pb-16 pt-32 sm:px-6 lg:min-h-[660px] lg:pb-24 lg:pt-36">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em]" style={{ color: "#5eead4" }}>
              Safer buildings. Clear, practical advice.
            </p>
            <h1 className="mt-5 text-[clamp(2.1rem,4.6vw,3.7rem)] font-extrabold leading-[1.06] tracking-tight text-white">
              Health &amp; Safety, Construction Safety and Fire Risk Assessments
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white sm:text-xl">
              Independent consultancy for landlords, employers and project teams.
            </p>
            <p className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-base font-semibold text-white backdrop-blur-sm">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#5eead4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>London, the Home Counties, and the wider UK by arrangement</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center rounded-full px-8 py-3.5 text-base font-bold transition hover:brightness-110"
                style={{ background: "#14b8a6", color: "#0c1f3f" }}
              >
                {CTA_PRIMARY_LABEL}
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-12 items-center rounded-full border border-white/60 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
              >
                View services
              </Link>
              <a
                href={SITE.phoneHref}
                className="inline-flex min-h-12 items-center px-2 py-3.5 text-base font-semibold text-white underline decoration-white/40 underline-offset-4"
              >
                {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CREDENTIALS STRIP ── verified credentials only (see CREDENTIALS in lib/site.ts). */}
      <section className="bg-slate-100">
        <ul className="mx-auto grid max-w-7xl gap-x-8 gap-y-2 px-5 py-6 text-base font-semibold leading-snug sm:grid-cols-2 sm:px-6 lg:grid-cols-4" style={{ color: "#0c1f3f" }}>
          <li>Chartered Member of IOSH (CMIOSH)</li>
          <li>Member, Institution of Fire Engineers (MIFireE)</li>
          <li>Level 4 Diploma in Fire Risk Assessment</li>
          <li>Level 5 Diploma in Fire Engineering Design</li>
        </ul>
      </section>

      {/* ── ONLINE TRAINING ── the four courses with prices, near the top at the director's request (29 December 2026). */}
      <section className="border-b border-slate-100 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <OnlineCourseCards />
        </div>
      </section>

      {/* ── LION RMS PLATFORM ── */}
      <PlatformHomeSection />

      {/* ── COMPLIANCE CHECK PROMO ── */}
      <ComplianceCheckBand />

      {/*
        ── SERVICES ── Six photographic headline cards (HOMEPAGE_FEATURED_SERVICES),
        then a plain row linking every other service from HOMEPAGE_SERVICE_CLUSTERS,
        so no service page loses its homepage link. Redesigned 16 December 2026.
      */}
      <section id="services" className="border-b border-slate-100 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: "#0c1f3f" }}>
              Our services
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">
              Six ways we help you meet your legal duties and keep people safe.
            </p>
          </div>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {HOMEPAGE_FEATURED_SERVICES.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="group block h-full overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(12,31,63,0.06),0_12px_32px_-12px_rgba(12,31,63,0.18)] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <div className="relative h-44 overflow-hidden sm:h-56 lg:h-60">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                    style={{ objectPosition: s.position }}
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-sm font-bold uppercase tracking-[0.12em] text-teal-800">{s.label}</p>
                  <h3 className="mt-2 text-[22px] font-bold leading-snug" style={{ color: "#0c1f3f" }}>{s.title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-slate-700">{s.desc}</p>
                  <span className="mt-4 inline-block text-base font-bold text-teal-800 group-hover:underline">Find out more &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-10 text-base leading-relaxed text-slate-700">
            <span className="font-semibold" style={{ color: "#0c1f3f" }}>More services: </span>
            {MORE_SERVICES.map((c, n) => (
              <span key={c.href}>
                {n > 0 && <span aria-hidden> &middot; </span>}
                <Link href={c.href} className="font-medium text-teal-700 underline decoration-teal-700/30 underline-offset-4 hover:decoration-teal-700">
                  {c.title}
                </Link>
              </span>
            ))}
            <span aria-hidden> &middot; </span>
            <Link href="/services" className="font-semibold text-teal-700 underline decoration-teal-700/30 underline-offset-4 hover:decoration-teal-700">
              All services
            </Link>
          </p>
        </div>
      </section>

      {/* ── WHY LION RMS ── three short, verifiable points */}
      <section className="border-b border-slate-100 py-12 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-6 lg:grid-cols-3 lg:gap-14">
          {[
            ["01", "Led by a chartered practitioner", "Health, safety and fire advice led by a chartered practitioner.", "/about", "About Batir"],
            ["02", "Reports you can act on", "Plain English, with actions prioritised so you know what to do first.", "/case-studies", "See case studies"],
            ["03", "Records kept in one place", "Findings, actions and evidence tracked in our digital compliance platform.", "/compliance-platform", "Explore the platform"],
          ].map(([n, t, b, href, link]) => (
            <div key={n}>
              <p className="text-sm font-bold text-teal-800">{n}</p>
              <h3 className="mt-2 text-2xl font-bold" style={{ color: "#0c1f3f" }}>{t}</h3>
              <p className="mt-3 text-lg leading-relaxed text-slate-700">{b}</p>
              <Link href={href} className="mt-3 inline-block text-base font-bold text-teal-800 underline decoration-teal-800/30 underline-offset-4 hover:decoration-teal-800">
                {link} &rarr;
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTORS ── compact band (16 December 2026): replaces the nine-card grid; every sector page stays linked. */}
      <section className="border-b border-slate-100 bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="text-2xl font-extrabold sm:text-3xl" style={{ color: "#0c1f3f" }}>Sectors we support</h2>
            <Link href="/sectors" className="text-base font-bold text-teal-800 underline decoration-teal-800/30 underline-offset-4 hover:decoration-teal-800">
              All sectors &rarr;
            </Link>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2 sm:gap-3">
            {SECTORS.map((sec) => (
              <li key={sec.slug}>
                {sec.hasPage ? (
                  <Link
                    href={`/sectors/${sec.slug}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-slate-300 bg-white px-4 py-2 text-base font-semibold sm:px-5 transition hover:border-teal-700 hover:text-teal-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    style={{ color: "#0c1f3f" }}
                  >
                    {sec.title}
                  </Link>
                ) : (
                  <span className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-base font-medium text-slate-700 sm:px-5">
                    {sec.title}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/*
        ── TESTIMONIALS REMOVED (1 November 2026) ──
        Three quotes attributed only to job titles — "Portfolio Manager",
        "Operations Director", "Project Lead" — with no record anywhere of
        who said them or whether we have permission to publish them.
        components/StatsBand.tsx already carried a note about "consented
        client quotes" being the thing that was missing.

        They are removed pending verification, and NOT replaced: a written
        testimonial is either a real client's words or it is nothing.

        The TESTIMONIALS array itself is left in lib/site.ts because
        components/TestimonialGrid.tsx still renders it on the three
        case-study detail pages. That is the same unverified content on a
        different URL, and it is flagged for Batir rather than changed here,
        since those pages are outside this homepage branch.
      */}

      {/* ── FINAL CTA ── */}
      <section
        className="py-24 relative isolate overflow-hidden"
        style={{ background: "linear-gradient(135deg,#0a1628 0%,#0f2040 55%,#0a1628 100%)" }}
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[700px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(0,201,167,0.15) 0%, transparent 70%)" }} />
        </div>
        <div className="relative mx-auto max-w-3xl px-5 sm:px-6 text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl leading-tight">
            Ready to stay compliant?<br />
            <span style={{ background: "linear-gradient(100deg,#00c9a7 0%,#5be3c0 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Let&rsquo;s talk.
            </span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed" style={{ color: "rgba(186,230,253,0.75)" }}>
            {/*
              Was "We'll respond the same day and can usually book within the
              week." The FAQ deliberately hedges instead, and the homepage
              should not promise more than the FAQ does. This is the FAQ's
              own wording.
            */}
            Get in touch for a clear, fixed-fee quote. We aim to be responsive and will agree a
            timescale with you up front.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full px-10 py-4 text-lg font-bold text-white shadow-xl transition hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, #00c9a7, #00a889)", boxShadow: "0 4px 24px rgba(0,201,167,0.35)" }}
            >
              {CTA_PRIMARY_LABEL} &rarr;
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-full border border-white/25 bg-white/5 px-10 py-4 text-lg font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              View Services
            </Link>
          </div>
          <ul className="mt-8 flex flex-col items-center justify-center gap-3 text-base font-semibold text-white sm:flex-row sm:gap-8">
            <li><a href={SITE.phoneHref} className="underline decoration-white/40 underline-offset-4">Call {SITE.phone}</a></li>
            <li><a href="https://wa.me/447766317818" className="underline decoration-white/40 underline-offset-4">WhatsApp</a></li>
            <li><a href={`mailto:${SITE.email}`} className="underline decoration-white/40 underline-offset-4">{SITE.email}</a></li>
          </ul>
          <p className="mt-5 text-sm">
            <Link href={CTA_SECONDARY_HREF} className="font-semibold underline decoration-teal-400/50 underline-offset-4" style={{ color: "#5be3c0" }}>
              Not sure yet? Take our {CTA_SECONDARY_LABEL.toLowerCase()} &rarr;
            </Link>
          </p>
          <p className="mt-6 text-sm" style={{ color: "rgba(186,230,253,0.4)" }}>
            Batir Turakulov, MIFireE &bull; CMIOSH &bull; Level 4 Diploma in Fire Risk Assessment &bull; Level 5 Diploma in Fire Engineering Design &bull; Lion Risk Management Solutions
          </p>
        </div>
      </section>

    </div>
  );
}
