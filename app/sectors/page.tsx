import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ServiceHero from "@/components/ServiceHero";
import EnquiryBand from "@/components/EnquiryBand";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import WhoWeHelp from "@/components/WhoWeHelp";
import { SECTORS } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/content-jsonld";

export const metadata: Metadata = {
  title: "Fire and Health & Safety Consultancy by Sector",
  description:
    "Fire safety and health & safety consultancy for residential blocks and HMOs, offices and commercial workplaces, education and industrial premises.",
  alternates: { canonical: "/sectors" },
  openGraph: {
    type: "website",
    title: "Sectors",
    description: "Fire safety and health & safety consultancy for residential blocks and HMOs, offices and commercial workplaces, education and industrial premises.",
    url: "/sectors",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sectors",
    description: "Fire safety and health & safety consultancy for residential blocks and HMOs, offices and commercial workplaces, education and industrial premises.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function SectorsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Sectors" }]} />
      <ServiceHero
        eyebrow="Sectors"
        title="Fire safety and health & safety expertise across nine sectors"
        body="Lion Risk Management Solutions works across residential, commercial, and construction environments. Below are the sectors we support most often — with dedicated guidance for the three we're asked about most."
        crumbs={[{ name: "Home", href: "/" }, { name: "Sectors" }]}
      />
      <section className="bg-white py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((s, i) => {
              const inner = (
                <>
                  {s.image && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <Image
                        src={s.image}
                        alt={s.imageAlt ?? ""}
                        fill
                        sizes="(min-width:1024px) 384px, (min-width:640px) 50vw, 100vw"
                        quality={75}
                        loading={i < 3 ? "eager" : "lazy"}
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        style={{ objectPosition: s.imagePosition ?? "50% 50%" }}
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    {s.hasPage && (
                      <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                        Dedicated guidance
                      </p>
                    )}
                    <h2 className="text-lg font-bold leading-snug text-navy-900">{s.title}</h2>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-700">{s.summary}</p>
                    {s.hasPage && (
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-all group-hover:gap-2.5">
                        View details
                        <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden>
                          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    )}
                  </div>
                </>
              );
              const cls =
                "group flex h-full flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-sm";
              return s.hasPage ? (
                <Link
                  key={s.slug}
                  href={`/sectors/${s.slug}`}
                  className={`${cls} transition duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-lg`}
                >
                  {inner}
                </Link>
              ) : (
                <div key={s.slug} className={cls}>
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Moved from the homepage, 16 December 2026 */}
      <WhoWeHelp />

      <EnquiryBand
        id="enquiry"
        heading="Not sure which sector fits your premises?"
        body="Tell us about your premises or project and we will recommend a proportionate, compliant way forward — with a clear, fixed-fee quote."
      />

    </>
  );
}
