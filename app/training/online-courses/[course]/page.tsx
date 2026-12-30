import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceHero from "@/components/ServiceHero";
import EnquiryBand from "@/components/EnquiryBand";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqAccordion from "@/components/FaqAccordion";
import { DEFAULT_OG_IMAGE, buildFaqPageSchema } from "@/lib/content-jsonld";
import { SITE, SITE_URL } from "@/lib/site";
import { TRAINING_PATH } from "@/lib/training";
import { ONLINE_COURSES, STARTER_PACK, getOnlineCourse, onlineCoursePath } from "@/lib/online-courses";

/*
 * One page per online course. All the wording is in lib/online-courses.ts,
 * with the rules for editing it.
 *
 * If the shop on the web app is ever shut, set BUY_ONLINE to false here and in
 * app/training/online-courses/page.tsx: the buy page is not there then.
 */
const BUY_ONLINE = true;
const BUY_URL = "https://learn.lionrms.uk/buy";
const ENQUIRY_HREF = "/contact?service=training";
const HUB = "/training/online-courses";

export const dynamicParams = false;
export const generateStaticParams = () => ONLINE_COURSES.map((c) => ({ course: c.slug }));

type Props = { params: Promise<{ course: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getOnlineCourse((await params).course);
  if (!c) return {};
  const title = c.metaTitle, description = c.metaDescription, url = onlineCoursePath(c.slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, images: [DEFAULT_OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE] },
  };
}

const h2 = "text-2xl font-extrabold text-navy-900 sm:text-3xl";
const para = "text-[17px] leading-relaxed text-slate-700";
const buyButton = "inline-flex min-h-12 items-center rounded-full bg-teal-700 px-8 py-3 text-base font-bold text-white transition hover:bg-teal-800";
const textLink = "inline-flex min-h-12 items-center text-base font-semibold text-navy-900 underline decoration-slate-400 underline-offset-4";

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className={`mt-4 space-y-2.5 ${para}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span aria-hidden className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-teal-500" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function OnlineCoursePage({ params }: Props) {
  const c = getOnlineCourse((await params).course);
  if (!c) notFound();
  const url = `${SITE_URL}${onlineCoursePath(c.slug)}`;
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.name,
    description: c.metaDescription,
    url,
    inLanguage: "en-GB",
    provider: { "@type": "Organization", name: SITE.name, url: SITE_URL },
    audience: { "@type": "Audience", audienceType: c.audience },
    syllabusSections: c.lessons.map((l) => ({ "@type": "Syllabus", name: l.title, description: l.learn })),
    offers: {
      "@type": "Offer",
      category: "Paid",
      url,
      price: c.price,
      priceCurrency: "GBP",
      priceSpecification: { "@type": "UnitPriceSpecification", price: c.price, priceCurrency: "GBP", valueAddedTaxIncluded: false, unitText: "person" },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqPageSchema(c.faqs)) }} />
      <BreadcrumbJsonLd
        items={[{ name: "Home", path: "/" }, { name: "Training", path: TRAINING_PATH }, { name: "Online training", path: HUB }, { name: c.name }]}
      />
      <ServiceHero
        eyebrow="Online course"
        title={c.heading}
        body={c.intro}
        crumbs={[{ name: "Home", href: "/" }, { name: "Training", href: TRAINING_PATH }, { name: "Online training", href: HUB }, { name: c.name }]}
        primaryHref={BUY_ONLINE ? BUY_URL : ENQUIRY_HREF}
        primaryLabel={BUY_ONLINE ? "Buy now" : "Enquire about this course"}
        accent
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14">
            <div className="space-y-12">
              <div id="lessons" className="scroll-mt-28">
                <h2 className={h2}>What the course covers</h2>
                <ol className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                  {c.lessons.map((l, i) => (
                    <li key={l.title} className="flex gap-4 py-4">
                      <span aria-hidden className="w-6 shrink-0 text-lg font-extrabold text-teal-700">{i + 1}</span>
                      <div>
                        <h3 className="text-lg font-bold leading-snug text-navy-900">{l.title}</h3>
                        <p className="mt-1 text-base leading-relaxed text-slate-700">{l.learn}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div id="who-it-is-for" className="scroll-mt-28">
                <h2 className={h2}>Who it is for</h2>
                <Ticks items={c.who} />
              </div>
              <div id="limits" className="scroll-mt-28">
                <h2 className={h2}>What it does not do</h2>
                <Ticks items={c.notFor} />
              </div>
            </div>

            <aside className="space-y-8">
              <div className="rounded-[18px] border border-teal-200 bg-teal-50/60 p-5 sm:p-7">
                <h2 className="text-xl font-bold text-navy-900">Price</h2>
                <p className="mt-2 text-3xl font-extrabold text-navy-900">£{c.price}</p>
                <p className="mt-1 text-base text-slate-700">plus VAT a person, with the certificate</p>
                <p className="mt-4 text-base leading-relaxed text-slate-700">10% off when you buy 25 or more places in one order, in any mix of our online courses.</p>
                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  <a href="#starter-pack" className="font-semibold text-navy-900 underline decoration-slate-400 underline-offset-4">{STARTER_PACK.title}</a>
                </p>
                <div className="mt-5 flex flex-col items-start gap-1">
                  {BUY_ONLINE && <a href={BUY_URL} className={buyButton}>Buy now</a>}
                  <Link href={ENQUIRY_HREF} className={textLink}>Ask a question first</Link>
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-navy-900">What is included</h2>
                <Ticks items={c.facts} />
              </div>
              <figure className="mx-auto w-full max-w-[260px]">
                <div className="overflow-hidden rounded-[22px] border-[6px] border-navy-900 bg-navy-900 shadow-lg">
                  <Image src="/img/training/online-lesson.jpg" alt="A lesson on a phone, with a video at the top and the same words written below" width={585} height={930} sizes="260px" className="h-auto w-full rounded-[16px]" />
                </div>
                <figcaption className="mt-3 text-base text-slate-700">A lesson from the fire marshal course on a phone.</figcaption>
              </figure>
            </aside>
          </div>

          <div id="starter-pack" className="scroll-mt-28 max-w-3xl">
            <h2 className={h2}>{STARTER_PACK.title}</h2>
            <p className={`mt-3 ${para}`}>{STARTER_PACK.body}</p>
            <Ticks items={STARTER_PACK.items} />
          </div>

          <div id="free-templates" className="scroll-mt-28">
            <h2 className={h2}>Free checklists and records to go with it</h2>
            <p className={`mt-3 max-w-2xl ${para}`}>Use these at work to put the training into practice. They are free for everyone, whether you buy a course or not.</p>
            <ul className="mt-6 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
              {c.templates.map((t) => (
                <li key={t.slug} className="py-4">
                  <Link href={`/downloads/${t.slug}`} className="text-lg font-bold text-navy-900 underline decoration-slate-400 underline-offset-4">{t.title}</Link>
                  <p className="mt-1 text-base leading-relaxed text-slate-700">{t.use}</p>
                </li>
              ))}
            </ul>
          </div>

          <div id="faq" className="scroll-mt-28 max-w-3xl">
            <h2 className={`${h2} mb-6`}>Common questions</h2>
            <FaqAccordion items={c.faqs} />
          </div>

          <nav aria-label="Related pages">
            <h2 className="mb-2 text-lg font-bold text-navy-900">Related</h2>
            <ul className="flex flex-wrap gap-x-8">
              {c.related.map((r) => <li key={r.href}><Link href={r.href} className={textLink}>{r.label}</Link></li>)}
            </ul>
          </nav>
        </div>
      </section>

      <EnquiryBand
        id="enquiry"
        heading="Not sure which training you need?"
        body="Tell us how many people need training and what your building is like. We will help you to choose."
        href={ENQUIRY_HREF}
        label="Ask about training"
      />
    </>
  );
}
