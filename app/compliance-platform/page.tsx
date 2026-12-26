import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ServiceHero from "@/components/ServiceHero";
import ExplainerPlayer from "@/components/ExplainerPlayer";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import PlatformCtas from "@/components/PlatformCtas";
import { DEFAULT_OG_IMAGE, buildFaqPageSchema, buildVideoObjectSchema } from "@/lib/content-jsonld";
import { PLATFORM_PATH } from "@/lib/site";
import {
  PLATFORM_AI,
  PLATFORM_AUDIENCES,
  PLATFORM_CAPABILITIES,
  PLATFORM_DEMO_NOTE,
  PLATFORM_FAQS,
  PLATFORM_JOURNEY,
  PLATFORM_PLANNED,
  PLATFORM_SCREENSHOTS,
} from "@/lib/platform";
import { PLATFORM_EXPLAINER, videoGuidePath } from "@/lib/videos";

const TITLE = "Health, Safety and Fire Compliance Software UK";
const DESCRIPTION =
  "UK risk, safety and compliance management platform: sites, assessments, actions, evidence and dashboards, with AI-assisted support being introduced.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PLATFORM_PATH },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: PLATFORM_PATH,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

const eyebrow = "text-xs font-bold uppercase tracking-[0.14em] text-teal-800";
const h2 = "mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl";
const lead = "mt-4 text-lg leading-relaxed text-slate-700";

export default function CompliancePlatformPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Compliance Platform" }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqPageSchema(PLATFORM_FAQS)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildVideoObjectSchema({
              name: PLATFORM_EXPLAINER.title,
              description: PLATFORM_EXPLAINER.description,
              thumbnailPaths: [PLATFORM_EXPLAINER.thumbnail, PLATFORM_EXPLAINER.ogImage],
              contentPath: PLATFORM_EXPLAINER.mp4,
              uploadDate: PLATFORM_EXPLAINER.uploadDate,
              durationSeconds: PLATFORM_EXPLAINER.durationSeconds,
              transcript: PLATFORM_EXPLAINER.transcript,
            }),
          ),
        }}
      />

      <ServiceHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Compliance Platform" }]}
        showCtas={false}
        eyebrow="The Lion RMS Platform"
        title="Digital risk, safety and compliance management in one place"
        body="The Lion RMS Compliance Platform is ready now, as part of the service we provide to our clients. It helps organisations see what they are responsible for, what is outstanding and what is due next. Ask Lion, our AI-assisted support, is coming next and is not yet generally available."
      >
        <PlatformCtas tone="dark" />
      </ServiceHero>

      {/* ── VIDEO ── */}
      <section id="video" className="scroll-mt-28 bg-white py-12 lg:py-16" aria-labelledby="video-heading">
        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <p className={eyebrow}>{PLATFORM_EXPLAINER.durationSeconds}-second introduction</p>
          <h2 id="video-heading" className={h2}>
            See the platform in under a minute
          </h2>
          <figure className="mt-6">
            <ExplainerPlayer
              title={PLATFORM_EXPLAINER.title}
              src={PLATFORM_EXPLAINER.mp4}
              poster={PLATFORM_EXPLAINER.poster}
              posterWidth={PLATFORM_EXPLAINER.posterWidth}
              posterHeight={PLATFORM_EXPLAINER.posterHeight}
              captions={PLATFORM_EXPLAINER.captions}
              durationLabel={`${PLATFORM_EXPLAINER.durationSeconds} seconds`}
            />
            <figcaption className="mt-3 text-sm leading-relaxed text-slate-600">
              {PLATFORM_EXPLAINER.aiDisclosure}
            </figcaption>
          </figure>
          <details className="mt-5 rounded-[14px] border border-navy-200 bg-navy-50">
            <summary className="flex min-h-12 cursor-pointer items-center px-5 py-3 text-[17px] font-bold text-navy-900">
              Read the transcript
            </summary>
            <div className="space-y-3 px-5 pb-5 text-[17px] leading-relaxed text-slate-800">
              {PLATFORM_EXPLAINER.transcript.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </details>
          <p className="mt-4 text-base text-slate-700">
            This video also has its own page, with a short quiz.{" "}
            <Link
              href={videoGuidePath(PLATFORM_EXPLAINER)}
              className="font-semibold text-teal-800 underline underline-offset-4"
            >
              Open the video guide
            </Link>
          </p>
        </div>
      </section>

      {/* ── WHO IT IS FOR ── */}
      <section className="border-y border-slate-100 bg-slate-50 py-12 lg:py-16" aria-labelledby="who-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="max-w-3xl">
            <p className={eyebrow}>Who it is for</p>
            <h2 id="who-heading" className={h2}>
              A risk management platform for organisations of different sizes
            </h2>
            <p className={lead}>
              Lion RMS is intended for businesses across different industries, from a small business with
              one premises to a large organisation with many sites, and is being designed with
              international projects in mind.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLATFORM_AUDIENCES.map((a) => (
              <li key={a.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-lg font-bold text-navy-900">{a.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-700">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CAPABILITIES ── */}
      <section id="features" className="scroll-mt-24 bg-white py-12 lg:py-20" aria-labelledby="features-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="max-w-3xl">
            <p className={eyebrow}>Available now</p>
            <h2 id="features-heading" className={h2}>
              Health and safety compliance software and fire safety management software, together
            </h2>
            <p className={lead}>
              These are the things organisations can use the platform for today. Items marked
              &ldquo;optional&rdquo; are switched on for an organisation by arrangement.
            </p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_CAPABILITIES.map((c) => (
              <li key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p
                  className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] ${
                    c.status === "available" ? "bg-teal-50 text-teal-800" : "bg-navy-50 text-navy-700"
                  }`}
                >
                  {c.status === "available" ? "Available now" : "Optional"}
                </p>
                <h3 className="mt-3 text-xl font-bold leading-snug text-navy-900">{c.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-700">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CLIENT JOURNEY ── */}
      <section className="border-y border-slate-100 bg-slate-50 py-12 lg:py-20" aria-labelledby="journey-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="max-w-3xl">
            <p className={eyebrow}>How it works</p>
            <h2 id="journey-heading" className={h2}>
              From your sites to the next action
            </h2>
          </div>
          <ol className="mt-8 grid gap-4 md:grid-cols-5">
            {PLATFORM_JOURNEY.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="text-sm font-bold text-teal-800">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg font-bold text-navy-900">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-700">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {PLATFORM_SCREENSHOTS.map((s) => (
              <figure key={s.src}>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_40px_-24px_rgba(12,31,63,0.45)]">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={s.width}
                    height={s.height}
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-base leading-relaxed text-slate-700">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-600">{PLATFORM_DEMO_NOTE}</p>
        </div>
      </section>

      {/* ── ASK LION ── */}
      <section id="ask-lion" className="scroll-mt-24 bg-white py-12 lg:py-20" aria-labelledby="ai-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-2">
          <div>
            <p className={eyebrow}>{PLATFORM_AI.eyebrow}</p>
            <h2 id="ai-heading" className={h2}>
              {PLATFORM_AI.heading}
            </h2>
            {PLATFORM_AI.paragraphs.map((p) => (
              <p key={p} className={lead}>
                {p}
              </p>
            ))}
          </div>
          <div className="grid content-start gap-5 rounded-2xl border border-navy-200 bg-navy-50 p-7">
            <div>
              <h3 className="text-lg font-bold text-navy-900">What it is designed to help with</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700">
                {PLATFORM_AI.does.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold text-navy-900">What it will not do</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700">
                {PLATFORM_AI.doesNot.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── PLANNED ── */}
      <section className="border-y border-slate-100 bg-slate-50 py-12 lg:py-20" aria-labelledby="planned-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="max-w-3xl">
            <p className={eyebrow}>Our longer-term vision</p>
            <h2 id="planned-heading" className={h2}>
              Where we want to take the platform
            </h2>
            <p className={lead}>
              The items below are planned. They are <strong>not available today</strong>, and no date is
              promised.
            </p>
          </div>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PLATFORM_PLANNED.map((p) => (
              <li key={p.title} className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-600">Planned</p>
                <h3 className="mt-2 text-xl font-bold text-navy-900">{p.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-700">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── QUESTIONS ── */}
      <section className="bg-white py-12 lg:py-20" aria-labelledby="platform-faq-heading">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <h2 id="platform-faq-heading" className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Frequently asked questions
          </h2>
          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {PLATFORM_FAQS.map((f) => (
              <details key={f.q} className="py-4">
                <summary className="cursor-pointer text-[17px] font-semibold text-navy-900">{f.q}</summary>
                <p className="mt-3 text-[17px] leading-relaxed text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-base leading-relaxed text-slate-700">
            Looking for consultancy as well? See our{" "}
            <Link href="/services/health-safety" className="font-semibold text-teal-800 underline underline-offset-4">
              health and safety consultancy
            </Link>
            ,{" "}
            <Link href="/services/fire-safety" className="font-semibold text-teal-800 underline underline-offset-4">
              fire risk assessments
            </Link>{" "}
            and{" "}
            <Link href="/services/compliance-support" className="font-semibold text-teal-800 underline underline-offset-4">
              compliance management
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section className="bg-navy-900 py-12 lg:py-20" aria-labelledby="platform-cta-heading">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-6">
          <h2 id="platform-cta-heading" className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Talk to us about the platform
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white">
            There is no public sign-up. Ask for a demonstration, or tell us you are interested and we will
            be in touch.
          </p>
          <div className="mt-8">
            <PlatformCtas tone="dark" align="center" />
          </div>
        </div>
      </section>
    </>
  );
}
