import type { Metadata } from "next";
import ServiceHero from "@/components/ServiceHero";
import EnquiryBand from "@/components/EnquiryBand";
import CaseStudyCard from "@/components/CaseStudyCard";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { CASE_STUDIES } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/content-jsonld";

export const metadata: Metadata = {
  title: "Fire and Health & Safety Case Studies",
  description:
    "Examples of fire safety, health & safety, and compliance management work delivered by Lion RMS for clients across London.",
  alternates: { canonical: "/case-studies" },
  openGraph: {
    type: "website",
    title: "Case Studies",
    description: "Examples of fire safety, health & safety, and compliance management work delivered by Lion RMS for clients across London.",
    url: "/case-studies",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies",
    description: "Examples of fire safety, health & safety, and compliance management work delivered by Lion RMS for clients across London.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function CaseStudiesPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: CASE_STUDIES.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/case-studies/${c.slug}`,
      name: c.title,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Case Studies" }]} />
      <ServiceHero
        eyebrow="Case Studies"
        title="Trusted by clients across London"
        body="A snapshot of the fire safety, health & safety, and compliance management work we deliver — from individual assessments to full ongoing compliance support."
        crumbs={[{ name: "Home", href: "/" }, { name: "Case Studies" }]}
      />
      <section className="bg-white py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((c) => (
              <CaseStudyCard
                key={c.slug}
                href={`/case-studies/${c.slug}`}
                sectorLabel={c.sectorLabel}
                title={c.title}
                body={c.excerpt}
                tags={c.tags}
              />
            ))}
            {/*
              OTHER_CASES is deliberately NOT rendered.

              Three summary-only entries — RAMS & construction phase plans,
              the property management company, and the consultancy firm — used
              to appear here through the same CaseStudyCard as the three real
              case studies. They carried the identical card styling and the
              identical hover lift, but no `href`, so they rendered as
              <article> rather than <a>: they rose under the cursor, could not
              be focused by keyboard, and led nowhere. A card that behaves like
              a link and is not one is worse than an absent card.

              The data stays in lib/case-studies.ts. Restoring any of these is
              a matter of writing its detail page and adding it to
              CASE_STUDIES — not of rendering a destination-less card again.
              tests/case-studies-cards.test.mjs fails if one comes back
              without somewhere to go.
            */}
          </div>
        </div>
      </section>

      <EnquiryBand
        id="enquiry"
        heading="Ready to manage your compliance better?"
        body="Get in touch to discuss how we can support compliance across your portfolio."
      />
    </>
  );
}
