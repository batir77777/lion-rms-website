import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceHero from "@/components/ServiceHero";
import BreadcrumbJsonLd, { type Crumb } from "@/components/BreadcrumbJsonLd";
import KnowledgeCentreNav from "@/components/KnowledgeCentreNav";
import VideoSection from "@/components/VideoSection";
import { buildVideoObjectSchema, DEFAULT_OG_IMAGE } from "@/lib/content-jsonld";
import { KNOWLEDGE_PATH } from "@/lib/knowledge-sections";
import { getGuide } from "@/lib/guides";
import { getTerm, displayTerm } from "@/lib/glossary";
import { getLegislation } from "@/lib/legislation";
import { getVideoGuide, videoGuidePath, videoGuides, VIDEO_GUIDES_PATH } from "@/lib/videos";

export const dynamicParams = false;

export function generateStaticParams() {
  return videoGuides().map((v) => ({ slug: v.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const video = getVideoGuide(slug);
  if (!video) return {};
  const path = videoGuidePath(video);
  return {
    title: video.pageTitle,
    description: video.pageDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "video.other",
      title: video.pageTitle,
      description: video.pageDescription,
      url: path,
      images: [{ url: video.ogImage, width: 1200, height: 630, alt: video.title }],
      videos: [{ url: video.mp4, type: "video/mp4", width: 1280, height: 720 }],
    },
    twitter: {
      card: "summary_large_image",
      title: video.pageTitle,
      description: video.pageDescription,
      images: [video.ogImage || DEFAULT_OG_IMAGE],
    },
  };
}

/*
 * A video's own page in the Knowledge Centre.
 *
 * Google calls a page whose main purpose is to show one video a "watch page",
 * and offers video features such as key moments only for those. A service page
 * with a video on it is supporting content, so this page exists for the video
 * itself: its own URL, a title and description unique to it, the player in the
 * main content, the transcript in the HTML, and a VideoObject describing it.
 *
 * The player, transcript and knowledge check are the same components the
 * Fire Risk Assessments page uses, so what a reader sees is identical.
 */
export default async function VideoGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const video = getVideoGuide(slug);
  if (!video) notFound();

  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Knowledge Centre", path: KNOWLEDGE_PATH },
    { name: "Video guides", path: VIDEO_GUIDES_PATH },
    { name: video.title },
  ];

  // Related reading is built from the real records, so a renamed or removed
  // page drops out of this list instead of leaving a dead link.
  const guide = getGuide("fire-risk-assessments-explained");
  const term = getTerm("fire-risk-assessment");
  const person = getTerm("responsible-person");
  const order = getLegislation("regulatory-reform-fire-safety-order-2005");
  const related = [
    { kind: "Service", title: "Fire Risk Assessments", href: "/services/fire-safety" },
    guide && { kind: "Guide", title: guide.title, href: `/guides/${guide.slug}` },
    order && { kind: "Legislation", title: order.title, href: `/legislation/${order.slug}` },
    term && { kind: "Glossary", title: displayTerm(term), href: `/glossary/${term.slug}` },
    person && { kind: "Glossary", title: displayTerm(person), href: `/glossary/${person.slug}` },
  ].filter((x): x is { kind: string; title: string; href: string } => Boolean(x));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildVideoObjectSchema({
              name: video.title,
              description: video.description,
              thumbnailPaths: [video.thumbnail, video.ogImage],
              contentPath: video.mp4,
              uploadDate: video.uploadDate,
              durationSeconds: video.durationSeconds,
              transcript: video.transcript,
            })
          ),
        }}
      />
      <BreadcrumbJsonLd items={crumbs} />

      <ServiceHero
        accent
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Knowledge Centre", href: KNOWLEDGE_PATH },
          { name: "Video guides", href: VIDEO_GUIDES_PATH },
          { name: video.title },
        ]}
        eyebrow="Video guide"
        title={video.title}
        body={video.lead}
        showCtas={false}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
          <KnowledgeCentreNav current={VIDEO_GUIDES_PATH} />

          <VideoSection
            video={video}
            quoteHref="/contact?service=fire-risk-assessment"
            showHeading={false}
          />

          <aside aria-labelledby="related-heading" className="mt-14 max-w-4xl">
            <h2 id="related-heading" className="text-2xl font-bold text-navy-900">
              Keep reading
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600">
              The video is a short overview. These pages go into the detail and the law behind it.
            </p>
            <ul className="mt-5 divide-y divide-slate-100 border-y border-slate-100">
              {related.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    <span className="w-28 shrink-0 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                      {item.kind}
                    </span>
                    <span className="text-base font-semibold text-navy-900 group-hover:text-teal-700">
                      {item.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-slate-600">
              General information for England and Wales. It is not a fire risk assessment, and it cannot tell you
              what your own building needs.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
