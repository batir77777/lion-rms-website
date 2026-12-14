import type { Metadata } from "next";
import Link from "next/link";
import PhotoHero from "@/components/PhotoHero";
import Reveal from "@/components/Reveal";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { DEFAULT_OG_IMAGE } from "@/lib/content-jsonld";
import { TRAINING_COURSES, trainingCoursePath, TRAINING_PATH } from "@/lib/training";

const TITLE = "Health & Safety Training and IOSH Managing Safely®";
const DESCRIPTION =
  "Training from Lion RMS: IOSH Managing Safely® for managers, supervisors and team leaders, and practical workplace health and safety and fire safety sessions for your own people.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: TRAINING_PATH },
  openGraph: { type: "website", title: TITLE, description: DESCRIPTION, url: TRAINING_PATH, images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
};

export default function TrainingIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Training" }]} />
      <PhotoHero
        eyebrow="Training"
        title="Health & safety training"
        body="Courses set by IOSH, and practical sessions built around your own workplace. The two are kept separate so you always know which you are booking."
      />

      <section className="bg-white pb-20">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          {/*
           * One card per entry in TRAINING_COURSES. A new course appears here,
           * in the sitemap, on the homepage and in the header menu by being
           * added to lib/training.ts.
           */}
          <div>
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Courses
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900">Courses</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {TRAINING_COURSES.map((c, i) => (
                <Reveal key={c.slug} delay={i * 50}>
                  <Link
                    href={trainingCoursePath(c.slug)}
                    className="block h-full rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:border-teal-100 hover:shadow-md"
                  >
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">{c.setBy}</p>
                    <h3 className="mb-2 text-lg font-bold text-navy-900">{c.title}</h3>
                    <p className="text-base leading-relaxed text-slate-500">{c.summary}</p>
                    <span className="mt-4 inline-block text-sm font-semibold text-teal-700">View the course &rarr;</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-6 max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                Workplace sessions
              </p>
              <h2 className="text-2xl font-extrabold text-navy-900">Practical sessions for your own people</h2>
            </div>
            <Reveal>
              <div className="flex flex-col items-start gap-4 rounded-2xl border border-teal-100 bg-teal-50/60 p-7 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xl text-base leading-relaxed text-slate-600">
                  Fire marshal, manual handling, working at height awareness, COSHH awareness, site
                  inductions and toolbox talks, built around the hazards in your own workplace. These are
                  not IOSH courses.
                </p>
                <Link
                  href="/services/health-safety-training"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
                >
                  View workplace sessions &rarr;
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
