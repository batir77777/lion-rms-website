import Link from "next/link";

interface CaseStudyCardProps {
  href?: string; // present only for case studies with a full detail page
  sectorLabel: string;
  title: string;
  body: string;
  tags: string[];
  /** Kept for call-site compatibility; the card no longer animates in. */
  delay?: number;
}

// Shared card used on /case-studies for both the three detailed case studies
// (which link through to /case-studies/[slug]) and the remaining
// summary-only entries (which don't yet have a detail page).
export default function CaseStudyCard({
  href,
  sectorLabel,
  title,
  body,
  tags,
}: CaseStudyCardProps) {
  const content = (
    <>
      {/*
        Text-led header band. The site holds no project photographs it has
        written permission to publish, so a case study is shown as a navy card
        with its sector, never with a stock image presented as the project.
      */}
      <div className="relative bg-navy-900 px-5 py-5 sm:px-6">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{ background: "radial-gradient(ellipse at 100% 0%, rgba(14,165,160,0.28) 0%, transparent 60%)" }}
        />
        <p className="relative inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal-300">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-400" aria-hidden />
          {sectorLabel}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="mb-3 text-xl font-bold leading-snug text-navy-900">{title}</h2>
        <p className="flex-1 text-[17px] leading-relaxed text-slate-700">{body}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800"
            >
              {t}
            </span>
          ))}
        </div>
        {href && (
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-all group-hover:gap-2.5">
            Read the case study
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </div>
    </>
  );

  const cardClass =
    "flex h-full flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-sm";

  return href ? (
    <Link
      href={href}
      className={`group ${cardClass} transition duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-lg`}
    >
      {content}
    </Link>
  ) : (
    <article className={cardClass}>{content}</article>
  );
}
