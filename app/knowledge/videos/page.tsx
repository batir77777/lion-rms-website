import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ServiceHero from "@/components/ServiceHero";
import BreadcrumbJsonLd, { type Crumb } from "@/components/BreadcrumbJsonLd";
import KnowledgeCentreNav from "@/components/KnowledgeCentreNav";
import { buildCollectionPageSchema, DEFAULT_OG_IMAGE } from "@/lib/content-jsonld";
import { KNOWLEDGE_PATH } from "@/lib/knowledge-sections";
import { videoGuides, videoGuidePath, videoService, VIDEO_GUIDES_PATH } from "@/lib/videos";

const TITLE = "Fire and H&S video guides in plain English";
const DESCRIPTION =
  "Short, subtitled video guides from the Lion RMS Knowledge Centre, each with a transcript and a quick knowledge check.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: VIDEO_GUIDES_PATH },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: VIDEO_GUIDES_PATH,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
};

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Knowledge Centre", path: KNOWLEDGE_PATH },
  { name: "Video guides" },
];

export default function VideoGuidesPage() {
  const videos = videoGuides();
  const jsonLd = buildCollectionPageSchema({
    name: "Video guides — Lion Risk Management Solutions",
    description: DESCRIPTION,
    path: VIDEO_GUIDES_PATH,
    items: videos.map((v) => ({ name: v.title, path: videoGuidePath(v) })),
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbJsonLd items={CRUMBS} />

      <ServiceHero
        accent
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Knowledge Centre", href: KNOWLEDGE_PATH },
          { name: "Video guides" },
        ]}
        eyebrow="Knowledge Centre"
        title="Video guides"
        body="Short, subtitled explainers on fire safety and health and safety duties. Each one has a transcript and a quick knowledge check."
        showCtas={false}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
          <KnowledgeCentreNav current={VIDEO_GUIDES_PATH} />

          <p className="mb-6 text-sm font-semibold text-slate-600">
            {videos.length} video guides · each under a minute · subtitled, with a transcript and a quick knowledge check
          </p>

          {/*
            Compact cards: one column on a phone, two on a tablet, three on a desktop. The poster is cropped to a
            fixed 16:9 frame so every card is the same height whatever the poster, and the summary is limited to
            three lines so six cards stay scannable. The full summary is on the watch page.
          */}
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {videos.map((v) => (
              <li key={v.id}>
                <Link
                  href={videoGuidePath(v)}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-teal-200 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  <Image
                    src={v.poster}
                    alt=""
                    width={v.posterWidth}
                    height={v.posterHeight}
                    sizes="(min-width: 1024px) 352px, (min-width: 640px) 45vw, 100vw"
                    className="aspect-video h-auto w-full object-cover"
                  />
                  <span className="flex flex-1 flex-col p-4 sm:p-5">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                      Video · {v.durationSeconds} seconds
                    </span>
                    <span className="mt-1.5 text-base font-bold leading-snug text-navy-900 group-hover:text-teal-700">
                      {v.title}
                    </span>
                    <span className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-slate-600">{v.lead}</span>
                    {videoService(v) && (
                      <span className="mt-auto pt-3 text-xs font-semibold text-slate-500">
                        Service: {videoService(v)?.title}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-slate-600">
            Video guides use illustrative AI-generated footage and AI-generated narration, and say so beside each
            video. They are general information for England and Wales, not a substitute for a professional
            assessment of your premises.
          </p>
        </div>
      </section>
    </>
  );
}
