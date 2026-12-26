import Link from "next/link";
import ExplainerPlayer from "@/components/ExplainerPlayer";
import KnowledgeCheck from "@/components/KnowledgeCheck";
import { CTA_PRIMARY_LABEL, SITE } from "@/lib/site";
import type { ExplainerVideo } from "@/lib/videos";

/*
 * The explainer-video block on a service page: heading, click-to-play player,
 * AI disclosure, collapsible transcript, three-question knowledge check and the
 * quotation and enquiry options.
 *
 * Server component. The transcript, disclosure and quiz questions are in the
 * page's HTML, so they are crawlable and readable without JavaScript. Only the
 * player and the quiz hydrate.
 *
 * It sits in the main content, visible without any interaction, because Google
 * indexes a video it can find on the page where the video is a real part of the
 * content, and the transcript beside it is what describes the video in text.
 */
export default function VideoSection({
  video,
  quoteHref,
  showHeading = true,
  watchHref,
}: {
  video: ExplainerVideo;
  quoteHref: string;
  /* False on the video's own page, where the page hero already carries the title and lead. */
  showHeading?: boolean;
  /* Set on the service page: a link to the video's own page in the Knowledge Centre. */
  watchHref?: string;
}) {
  const headingId = `${video.id}-heading`;
  /* Without the section heading above them, the blocks below it are h2s, so no level is skipped. */
  const Heading = showHeading ? "h3" : "h2";
  return (
    <div id="video" className={`${showHeading ? "mt-14" : ""} scroll-mt-28`}>
      {showHeading && (
      <div className="mb-6 max-w-2xl">
        <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
          Short guide
        </p>
        <h2 id={headingId} className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
          {video.title}
        </h2>
        <p className="mt-3 text-[17px] leading-relaxed text-slate-700">{video.lead}</p>
      </div>
      )}

      <figure className="max-w-4xl">
        <ExplainerPlayer
          title={video.title}
          src={video.mp4}
          poster={video.poster}
          posterWidth={video.posterWidth}
          posterHeight={video.posterHeight}
          captions={video.captions}
          durationLabel={`${video.durationSeconds} seconds`}
        />
        <figcaption className="mt-3 text-sm leading-relaxed text-slate-600">{video.aiDisclosure}</figcaption>
        <noscript>
          <p className="mt-2 text-sm text-slate-700">
            <a href={video.mp4} className="font-semibold underline underline-offset-4">
              Open the video ({video.mp4SizeLabel})
            </a>
          </p>
        </noscript>
      </figure>

      <details className="group mt-5 max-w-4xl rounded-[14px] border border-navy-200 bg-navy-50">
        <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-5 py-3 text-[17px] font-bold text-navy-900 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-teal-700">
          <span>Read the transcript</span>
          <span aria-hidden className="text-teal-700 transition group-open:rotate-180 motion-reduce:transition-none">
            &#9662;
          </span>
        </summary>
        <div className="space-y-3 px-5 pb-5 text-[17px] leading-relaxed text-slate-800">
          {video.transcript.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <p className="text-[16px] text-slate-700">
            <strong>On screen:</strong> {video.onScreenText}
          </p>
          <p className="text-[16px] text-slate-700">
            <strong>What you see:</strong> {video.visualDescription}
          </p>
          <p className="text-[16px]">
            <a
              href={video.captionsSrt}
              download
              className="font-semibold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:decoration-teal-800"
            >
              Download the captions (SRT)
            </a>
          </p>
        </div>
      </details>

      {watchHref && (
        <p className="mt-4 max-w-4xl text-[16px] text-slate-700">
          This video also has its own page in the Knowledge Centre.{" "}
          <Link href={watchHref} className="font-semibold text-teal-800 underline decoration-teal-300 underline-offset-4 hover:decoration-teal-800">
            Open the video guide
          </Link>
        </p>
      )}

      <div className="mt-8 max-w-4xl">
        <KnowledgeCheck
          questions={video.quiz}
          quoteHref={quoteHref}
          quoteLabel={video.enquiryLabel ?? CTA_PRIMARY_LABEL}
          enquiryHref="/contact"
          /* Spread only when set: an explicit undefined prop would add "$undefined" to the
             page's serialised data and change the first video's page for no visible reason. */
          {...(video.quizFootnote ? { footnote: video.quizFootnote } : {})}
          headingLevel={showHeading ? 3 : 2}
        />
      </div>

      <div className="mt-8 max-w-4xl rounded-[18px] border border-teal-100 bg-teal-50/60 p-5 sm:p-7">
        <Heading className="text-xl font-bold text-navy-900">
          {video.enquiryHeading ?? "Talk to us about your premises"}
        </Heading>
        <p className="mt-1.5 max-w-2xl text-[17px] leading-relaxed text-slate-700">
          {video.enquiryBody ??
            "Tell us about the building and what you need. Every building is different, so the scope depends on the premises."}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link
            href={quoteHref}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-teal-700 px-6 py-3 text-base font-bold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            {video.enquiryLabel ?? CTA_PRIMARY_LABEL} &rarr;
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-navy-900 bg-white px-6 py-3 text-base font-bold text-navy-900 transition hover:bg-navy-50 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Make an enquiry
          </Link>
          <a
            href={SITE.phoneHref}
            className="text-base font-semibold text-navy-900 underline decoration-slate-300 underline-offset-4 hover:decoration-navy-900"
          >
            Call {SITE.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
