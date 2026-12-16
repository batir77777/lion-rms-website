import Link from "next/link";
import EnquiryBand from "@/components/EnquiryBand";
import RelatedContent from "@/components/RelatedContent";
import TestimonialGrid from "@/components/TestimonialGrid";
import type { CaseStudy } from "@/lib/case-studies";
import { getSector, getCategory } from "@/lib/site";
import { getGuide } from "@/lib/guides";

function KeyFactsPanel({ facts }: { facts: CaseStudy["keyFacts"] }) {
  const rows: Array<[string, string]> = [
    ["Sector", facts.sector],
    ["Building type", facts.buildingType],
    ["Location", facts.location],
    ["Service provided", facts.serviceProvided],
    ["Project type", facts.projectType],
    ["Risk profile", facts.riskLevel],
    ["Year", facts.yearCompleted],
  ];
  return (
    <div className="rounded-[18px] border border-teal-100 bg-teal-50/60 p-5 sm:p-7">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">Key facts</p>
      <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">{label}</dt>
            <dd className="mt-1 text-[15px] font-medium text-navy-900">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="mb-4 text-xl font-bold text-navy-900">{title}</h2>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-[17px] leading-relaxed text-slate-700">
            <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-500" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CaseStudyDetail({ study }: { study: CaseStudy }) {
  // Only sectors with a live page (`hasPage: true`) get a href — the rest
  // still show as plain text (see RelatedContent) rather than linking to a
  // sector route that doesn't exist yet. Mirrors the same hasPage guard
  // already used for the sector grid on the homepage and /sectors index.
  const relatedSectorItems = study.relatedSectors
    .map((slug) => getSector(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .map((s) => ({ label: s.title, href: s.hasPage ? `/sectors/${s.slug}` : undefined }));

  const relatedServiceItems = study.relatedServices
    .map((slug) => getCategory(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => ({ label: c.title, href: `/services/${c.slug}` }));

  const relatedGuideItems = (study.relatedInsightSlugs ?? [])
    .map((slug) => getGuide(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((g) => ({ label: g.title, href: `/guides/${g.slug}` }));

  return (
    <>
    <section className="bg-white py-12 lg:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <KeyFactsPanel facts={study.keyFacts} />

        <div className="mt-12 space-y-12">
            <div>
              <h2 className="mb-4 text-xl font-bold text-navy-900">Overview</h2>
              <p className="text-[17px] leading-relaxed text-slate-700">{study.overview}</p>
            </div>
            <ListSection title="Scope of work" items={study.scopeOfWork} />
            <ListSection title="Challenges identified" items={study.challenges} />
            <ListSection title="Recommendations delivered" items={study.recommendations} />
            <div>
              <h2 className="mb-4 text-xl font-bold text-navy-900">Outcome</h2>
              <p className="text-[17px] leading-relaxed text-slate-700">{study.outcome}</p>
            </div>
        </div>

        <RelatedContent
          groups={[
            { heading: "Related services", items: relatedServiceItems },
            { heading: "Related sectors", items: relatedSectorItems },
            { heading: "Related guides", items: relatedGuideItems },
          ]}
        />
      </div>
    </section>

    {/*
      TestimonialGrid unmounted 1 November 2026, with the same three quotes
      coming off the homepage. They are attributed to job titles only, with
      no record of who said them or whether we have permission to publish.
      Unverified on a case-study page is unverified anywhere.

      Not replaced. The import and the component are left in place so this is
      one line to restore once there are consented quotes to show.
    */}

    <EnquiryBand
      id="enquiry"
      heading="Facing something similar?"
      body="Get in touch to discuss how we can support fire safety and compliance for your premises or project."
    />

    <p className="bg-white py-6 text-center text-sm">
      <Link href="/case-studies" className="font-semibold text-teal-700 hover:underline">
        ← All case studies
      </Link>
    </p>
    </>
  );
}
