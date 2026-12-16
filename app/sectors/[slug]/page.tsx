import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceHero from "@/components/ServiceHero";
import EnquiryBand from "@/components/EnquiryBand";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceCheckCTA from "@/components/ServiceCheckCTA";
import ProcessSteps from "@/components/ProcessSteps";
import RelatedContent from "@/components/RelatedContent";
import {
  SECTORS,
  SITE,
  SITE_URL,
  getSector,
  getCategory,
  COVERAGE_COUNTIES,
} from "@/lib/site";
import { getCaseStudiesForSector } from "@/lib/case-studies";
import { getGuidesForSector } from "@/lib/guides";
import { DEFAULT_OG_IMAGE } from "@/lib/content-jsonld";

export function generateStaticParams() {
  return SECTORS.filter((s) => s.hasPage).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector || !sector.hasPage) return { title: "Sector" };
  return {
    title: sector.metaTitle ?? sector.title,
    description: sector.metaDescription ?? sector.body ?? sector.summary,
    alternates: { canonical: `/sectors/${slug}` },
    openGraph: {
      type: "website",
      title: sector.metaTitle ?? sector.title,
      description: sector.metaDescription ?? sector.body ?? sector.summary,
      url: `/sectors/${slug}`,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: sector.metaTitle ?? sector.title,
      description: sector.metaDescription ?? sector.body ?? sector.summary,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function SectorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector || !sector.hasPage) notFound();

  const relatedCategories = (sector.relatedServices ?? [])
    .map((s) => getCategory(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  // Category pages first, then any standalone service pages (sector.relatedLinks).
  // One list, one map, so a sector without relatedLinks renders exactly as before.
  const relatedChips = [
    ...relatedCategories.map((c) => ({ key: c.slug, href: `/services/${c.slug}`, label: c.title })),
    ...(sector.relatedLinks ?? []).map((l) => ({ key: l.href, href: l.href, label: l.label })),
  ];

  const relatedCaseStudies = getCaseStudiesForSector(slug);
  const relatedGuides = getGuidesForSector(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${sector.title} — Fire & Health & Safety Consultancy`,
    description: sector.metaDescription ?? sector.body ?? sector.summary,
    serviceType: relatedCategories.map((c) => c.title),
    url: `${SITE_URL}/sectors/${sector.slug}`,
    provider: {
      "@type": "ProfessionalService",
      name: SITE.name,
      url: SITE_URL,
    },
    areaServed: [
      { "@type": "City", name: "London" },
      ...COVERAGE_COUNTIES.map((c) => ({ "@type": "AdministrativeArea", name: c })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Sectors", path: "/sectors" },
          { name: sector.title },
        ]}
      />
      <ServiceHero
        eyebrow="Sector"
        title={sector.title}
        body={sector.body ?? sector.summary}
        image={sector.image}
        imageAlt={sector.imageAlt}
        position={sector.imagePosition}
        variant="overlay"
        crumbs={[{ name: "Home", href: "/" }, { name: "Sectors", href: "/sectors" }, { name: sector.title }]}
      />

      <section className="bg-white py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">

          {/* Key considerations */}
          {sector.considerations && sector.considerations.length > 0 && (
            <>
              <h2 className="mb-6 text-2xl font-bold text-navy-900">Key considerations</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {sector.considerations.map((c, i) => (
                  <div
                    key={c}
                    className="flex h-full items-start gap-3 rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-800">
                      {i + 1}
                    </span>
                    <p className="text-[17px] leading-relaxed text-slate-700">{c}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Related services */}
          {relatedChips.length > 0 && (
            <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-8">
              <p className="text-sm font-semibold text-slate-700">Relevant services:</p>
              {relatedChips.map((c) => (
                <Link
                  key={c.key}
                  href={c.href}
                  className="rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-800 transition hover:bg-teal-100"
                >
                  {c.label}
                </Link>
              ))}
            </div>
          )}

          <RelatedContent
            groups={[
              {
                heading: "Related case studies",
                items: relatedCaseStudies.map((c) => ({ label: c.title, href: `/case-studies/${c.slug}` })),
              },
              {
                heading: "Related guides",
                items: relatedGuides.map((g) => ({ label: g.title, href: `/guides/${g.slug}` })),
              },
            ]}
          />

          {/* Compliance Check promo */}
          <div className="mt-12">
            <ServiceCheckCTA />
          </div>
        </div>
      </section>

      <ProcessSteps />

      <EnquiryBand
        id="enquiry"
        heading={`Discuss your ${sector.title.toLowerCase()} requirements`}
        body="Tell us about your premises or project and we will recommend a proportionate, compliant way forward."
      />
    </>
  );
}
