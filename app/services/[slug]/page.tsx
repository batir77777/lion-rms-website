import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceHero from "@/components/ServiceHero";
import EnquiryBand from "@/components/EnquiryBand";
import PriceNote from "@/components/PriceNote";
import ProcessSteps from "@/components/ProcessSteps";
import Reveal from "@/components/Reveal";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceCheckCTA from "@/components/ServiceCheckCTA";
import RelatedContent from "@/components/RelatedContent";
import RiskCards from "@/components/RiskCards";
import VideoSection from "@/components/VideoSection";
import CredentialsStrip from "@/components/CredentialsStrip";
import PlatformCrossLink from "@/components/PlatformCrossLink";
import { SERVICE_CATEGORIES, SERVICES_IN_DISPLAY_ORDER, SITE, SITE_URL, getCategory, COVERAGE_COUNTIES } from "@/lib/site";
import { getCaseStudiesForService } from "@/lib/case-studies";
import { getGuidesForService } from "@/lib/guides";
import { DEFAULT_OG_IMAGE, buildVideoObjectSchema, buildFaqPageSchema } from "@/lib/content-jsonld";
import { getExplainerVideo, videoGuidePath } from "@/lib/videos";

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return { title: "Service" };
  return {
    title: cat.metaTitle ?? cat.title,
    description: cat.metaDescription ?? cat.intro,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      type: "website",
      title: cat.metaTitle ?? cat.title,
      description: cat.metaDescription ?? cat.intro,
      url: `/services/${slug}`,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: cat.metaTitle ?? cat.title,
      description: cat.metaDescription ?? cat.intro,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();

  const relatedCaseStudies = getCaseStudiesForService(slug);
  const relatedGuides = getGuidesForService(slug);

  // Opt-in: only a category that names a `video` renders the section and emits
  // the VideoObject, so every other service page is unchanged.
  const video = getExplainerVideo(cat.video);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: cat.title,
    description: cat.intro,
    serviceType: cat.eyebrow,
    url: `${SITE_URL}/services/${cat.slug}`,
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
          { name: "Services", path: "/services" },
          { name: cat.title },
        ]}
      />
      {cat.faqs && cat.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqPageSchema(cat.faqs)) }}
        />
      )}
      {video && (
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
      )}
      <ServiceHero
        eyebrow={cat.eyebrow}
        title={cat.title}
        body={cat.intro}
        image={cat.heroImage}
        imageAlt={cat.heroImageAlt}
        position={cat.heroPosition}
        variant={cat.heroVariant}
        accent
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: cat.title },
        ]}
        primaryHref={cat.ctaHref ?? "/contact"}
      />

      {cat.showCredentials && <CredentialsStrip />}

      {/*
       * Opt-in card band. Only categories that declare `riskCards` render it,
       * so every other service page is byte-identical. Heading and standfirst
       * come from the category rather than from a ternary on its title here,
       * because the band now serves two different propositions — hazards
       * assessed on an industrial site, and training sessions delivered.
       */}
      {cat.riskCards && cat.riskCards.length > 0 && (
        <RiskCards
          cards={cat.riskCards}
          heading={cat.cardsHeading ?? "What we assess on site"}
          intro={cat.cardsIntro}
        />
      )}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">

          {/*
           * Two render paths. Most categories carry a flat `items` list and
           * render as before — a single grid, each item an <h2>. A category
           * with `sections` (currently only fire-safety, see ServiceSection
           * in lib/site.ts) renders each section as its own <h2> with a
           * stable, deep-linkable `id`, and its items as <h3> children —
           * correct heading nesting for a page that now covers two distinct
           * propositions rather than one. `scroll-mt-28` matches the anchor
           * convention already used for in-page headings in
           * components/MDXContent.tsx, so a linked section isn't hidden
           * under the fixed header when the browser jumps to it.
           */}
          {cat.sections ? (
            <div className="space-y-14">
              {cat.sections.map((section) => (
                <div key={section.id} id={section.id} className="scroll-mt-28">
                  <div className="mb-6 max-w-2xl">
                    <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                      {section.eyebrow}
                    </p>
                    <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">{section.title}</h2>
                    <p className="mt-3 text-[17px] leading-relaxed text-slate-700">{section.intro}</p>
                  </div>
                  <div className={section.featured ? "grid gap-6" : section.threeUp ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-6 sm:grid-cols-2"}>
                    {section.items.map((item, i) => (
                      <Reveal key={item.name} delay={i * 50}>
                        <div
                          className={`h-full rounded-[18px] border border-slate-200 bg-white shadow-sm transition hover:shadow-md hover:border-teal-200 ${
                            section.featured ? "p-6 sm:p-8" : "p-5 sm:p-7"
                          }`}
                        >
                          <h3 className={section.featured ? "mb-2 text-xl font-bold text-navy-900" : "mb-2 text-xl font-bold leading-snug text-navy-900"}>
                            {item.name}
                          </h3>
                          <p className="text-[17px] leading-relaxed text-slate-700">{item.desc}</p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                  {section.note && (
                    <p className="mt-6 max-w-3xl text-[17px] leading-relaxed text-slate-700">{section.note}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {(cat.items ?? []).map((item, i) => (
                <Reveal key={item.name} delay={i * 50}>
                  {/*
                    `item.id` (repositioning PR2) exists only on the
                    "RAMS and Construction Phase Plans" item today — the
                    homepage's Construction Health & Safety card deep-links
                    here rather than to a page that doesn't exist yet.
                    `scroll-mt-28` matches the anchor convention used
                    elsewhere on this site (see the ServiceSection note above)
                    so the linked item isn't hidden under the fixed header.

                    The `id` prop is spread in only when present, rather than
                    written as `id={item.id}`, so that items without one don't
                    serialise an explicit `"id":"$undefined"` into the RSC
                    payload — that would move every other flat-item category's
                    (fire-engineering, compliance-support) recorded content
                    hash in lib/page-dates.ts for no reader-visible reason.
                    With the spread, only health-safety's payload changes,
                    which is the one page that legitimately gained an anchor.
                  */}
                  <div
                    {...(item.id ? { id: item.id } : {})}
                    className={`h-full rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7 transition hover:shadow-md hover:border-teal-200${item.id ? " scroll-mt-28" : ""}`}
                  >
                    <h2 className="mb-2 text-xl font-bold leading-snug text-navy-900">{item.name}</h2>
                    <p className="text-[17px] leading-relaxed text-slate-700">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          {(cat.slug === "fire-safety" || cat.slug === "health-safety") && <PriceNote id={cat.slug === "fire-safety" ? "fire" : "health-safety"} />}

          {/* Opt-in "how an engagement works" block. Only a category that declares `approach` renders it. */}
          {cat.approach && (
            <section className="mt-16 border-t border-slate-100 pt-12" aria-labelledby="approach-heading">
              <h2 id="approach-heading" className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
                {cat.approach.heading}
              </h2>
              <p className="mt-3 max-w-3xl text-[17px] leading-relaxed text-slate-700">{cat.approach.intro}</p>
              <ol className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
                {cat.approach.steps.map((step, i) => (
                  <li key={step.title}>
                    <span className="font-display text-base font-bold text-teal-800">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 font-display text-xl font-bold text-navy-900">{step.title}</h3>
                    <p className="mt-2 text-[17px] leading-relaxed text-slate-700">{step.body}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-8">
                <Link
                  href={cat.approach.enquiryHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
                >
                  {cat.approach.enquiryLabel} &rarr;
                </Link>
              </p>
            </section>
          )}

          {/* Opt-in explainer video, quiz and enquiry options. See components/VideoSection.tsx. */}
          {video && <VideoSection video={video} quoteHref={cat.ctaHref ?? "/contact"} watchHref={videoGuidePath(video)} />}

          {/*
           * The "also available" pointer (repositioning PR3) — present only
           * on `fire-safety`, at the anchor Fire Safety Consultancy used to
           * occupy when it shared this page. Deliberately NOT a section: one
           * summary sentence and a link, never the item cards that used to
           * render here, so this block cannot drift into duplicating the
           * content that now lives at `pointer.href`. See ServicePointer
           * in lib/site.ts.
           */}
          {cat.pointers?.map((pointer) =>
            /*
             * Two layouts, deliberately not one with an optional media slot.
             * The plain layout below is reproduced exactly as it shipped,
             * because threading a conditional column through it would change
             * the rendered HTML — and so the recorded content hash — of every
             * other page carrying a pointer, none of which gained anything.
             * Only `manufacturing-industrial-safety` declares `media`.
             */
            pointer.media ? (
              <div key={pointer.id} id={pointer.id} className="mt-14 scroll-mt-28">
                <Reveal>
                  <div className="overflow-hidden rounded-2xl border border-teal-100 bg-teal-50/60">
                    <div className="grid gap-7 p-7">
                      <div>
                        <p className="mb-1.5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                          {pointer.eyebrow}
                        </p>
                        <h2 className="text-lg font-bold text-navy-900">{pointer.title}</h2>
                        <p className="mt-1.5 text-base leading-relaxed text-slate-600">{pointer.body}</p>
                        {pointer.bodySecondary && (
                          <p className="mt-3 text-base leading-relaxed text-slate-600">
                            {pointer.bodySecondary}
                          </p>
                        )}
                        <Link
                          href={pointer.href}
                          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
                        >
                          {pointer.linkLabel} &rarr;
                        </Link>
                      </div>
                      <figure>
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-teal-100 bg-white shadow-sm">
                          {pointer.media.src ? (
                            <Image
                              src={pointer.media.src}
                              alt={pointer.media.alt}
                              fill
                              sizes="(max-width: 1280px) 100vw, 980px"
                              className="object-cover object-top"
                            />
                          ) : (
                            /*
                             * No invented dashboard. A labelled empty frame
                             * says plainly that the capture is outstanding,
                             * which is true; a drawn one would be a fabricated
                             * record of a compliance system, which is the one
                             * thing this slot must never hold.
                             */
                            <div
                              aria-hidden
                              className="flex h-full w-full items-center justify-center bg-slate-50 px-6 text-center"
                            >
                              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                                Platform screenshot to follow
                              </span>
                            </div>
                          )}
                        </div>
                        {(pointer.media.caption || pointer.media.disclosure) && (
                          <figcaption className="mt-3">
                            {pointer.media.caption && (
                              <span className="block text-sm leading-relaxed text-slate-600">
                                {pointer.media.caption}
                              </span>
                            )}
                            {pointer.media.disclosure && (
                              <span className="mt-1 block text-xs leading-relaxed text-slate-500">
                                {pointer.media.disclosure}
                              </span>
                            )}
                          </figcaption>
                        )}
                      </figure>
                    </div>
                  </div>
                </Reveal>
              </div>
            ) : (
            <div key={pointer.id} id={pointer.id} className="mt-14 scroll-mt-28">
              <Reveal>
                <div className="flex flex-col items-start gap-4 rounded-2xl border border-teal-100 bg-teal-50/60 p-7 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="mb-1.5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                      {pointer.eyebrow}
                    </p>
                    <h2 className="text-lg font-bold text-navy-900">{pointer.title}</h2>
                    <p className="mt-1.5 max-w-xl text-base leading-relaxed text-slate-600">{pointer.body}</p>
                    {pointer.bodySecondary && (
                      <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                        {pointer.bodySecondary}
                      </p>
                    )}
                  </div>
                  <Link
                    href={pointer.href}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
                  >
                    {pointer.linkLabel} &rarr;
                  </Link>
                </div>
              </Reveal>
            </div>
            )
          )}

          <PlatformCrossLink slug={cat.slug} />

          {/* Opt-in FAQs: plain <details>, no script. The same array feeds the FAQPage JSON-LD above. */}
          {cat.faqs && cat.faqs.length > 0 && (
            <section className="mt-16 border-t border-slate-100 pt-12" aria-labelledby="service-faq-heading">
              <h2 id="service-faq-heading" className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
                Frequently asked questions
              </h2>
              <div className="mt-6 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
                {cat.faqs.map((f) => (
                  <details key={f.q} className="group py-4">
                    <summary className="cursor-pointer list-none text-[17px] font-semibold text-navy-900 marker:content-none">
                      {f.q}
                    </summary>
                    <p className="mt-3 text-[17px] leading-relaxed text-slate-700">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Other services */}
          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-8">
            {/*
              Rendered in SERVICES_IN_DISPLAY_ORDER, not array order, so this
              strip agrees with /services and the header menu instead of
              presenting a third sequence. Same set of links either way.
            */}
            <p className="text-sm font-medium text-slate-500">Also available:</p>
            {SERVICES_IN_DISPLAY_ORDER.filter((c) => c.slug !== cat.slug).map((c) => (
              <Link
                key={c.slug}
                href={`/services/${c.slug}`}
                className="rounded-full border border-teal-100 bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-700 transition hover:bg-teal-100"
              >
                {c.title}
              </Link>
            ))}
          </div>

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
              ...(cat.resourceGroups ?? []),
            ]}
          />

          {/* Compliance Check promo */}
          <div className="mt-12">
            <ServiceCheckCTA />
          </div>

        </div>
      </section>

      {cat.showProcess && <ProcessSteps />}

      <EnquiryBand
        id="enquiry"
        heading={`Discuss your ${cat.eyebrow.toLowerCase()} requirements`}
        body="Tell us about your premises or project and we will recommend a proportionate, compliant way forward."
        href={cat.ctaHref ?? "/contact"}
      />
    </>
  );
}
