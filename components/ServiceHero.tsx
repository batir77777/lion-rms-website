import Image from "next/image";
import Link from "next/link";
import { CTA_PRIMARY_LABEL, SITE } from "@/lib/site";

/*
 * ServiceHero — the hero for every service, sector, index and case-study
 * page, built to the approved homepage standard (16 December 2026): navy and
 * teal, a photograph where one exists, one primary action and a phone number.
 *
 * Three variants, chosen by the page, not by the component:
 *
 *   overlay  A photograph with a left-to-right navy overlay and the text on
 *            top. For photographs that are dark or busy enough to carry text.
 *   split    A navy text panel beside the untouched photograph. For a bright
 *            photograph (a white wall, a pale interior), which an overlay
 *            would wash out or hide behind the headline. Stacks on phones.
 *   compact  No photograph. Index pages, case-study detail, contact.
 *
 * The photograph is the LCP element, hence `priority`, an explicit `sizes`
 * and a fixed quality. It is never shown without alt text.
 *
 * The H1 and the introductory text are passed in unchanged by each page; this
 * component only changes how they are presented.
 */
export type HeroVariant = "overlay" | "split" | "compact";

export interface HeroCrumb {
  name: string;
  href?: string;
}

export default function ServiceHero({
  eyebrow,
  title,
  body,
  image,
  imageAlt,
  position = "50% 50%",
  variant,
  crumbs,
  primaryHref = "/contact",
  primaryLabel = CTA_PRIMARY_LABEL,
  showCtas = true,
  children,
}: {
  eyebrow: string;
  title: string;
  /* A string renders one paragraph; an array renders one paragraph each. */
  body: string | string[];
  image?: string;
  imageAlt?: string;
  position?: string;
  variant?: HeroVariant;
  crumbs?: HeroCrumb[];
  primaryHref?: string;
  primaryLabel?: string;
  showCtas?: boolean;
  children?: React.ReactNode;
}) {
  const kind: HeroVariant = image ? (variant ?? "overlay") : "compact";
  const paragraphs = Array.isArray(body) ? body : [body];

  const text = (
    <div className="max-w-2xl">
      {crumbs && crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-white">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {crumbs.map((c, i) => {
              const last = i === crumbs.length - 1;
              return (
                <li key={`${c.name}-${i}`} className="flex items-center gap-x-2">
                  {c.href && !last ? (
                    <Link href={c.href} className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current={last ? "page" : undefined} className="font-semibold">
                      {c.name}
                    </span>
                  )}
                  {!last && (
                    <span aria-hidden className="text-white/60">
                      /
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-teal-300">{eyebrow}</p>
      <h1 className="mt-4 text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold leading-[1.06] tracking-tight text-white">
        {title}
      </h1>
      {paragraphs.map((p, i) => (
        <p key={i} className="mt-5 max-w-xl text-lg leading-relaxed text-white sm:text-xl">
          {p}
        </p>
      ))}
      {children && <div className="mt-6">{children}</div>}
      {showCtas && (
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href={primaryHref}
            className="inline-flex min-h-12 items-center rounded-full bg-teal-500 px-8 py-3.5 text-base font-bold text-navy-900 transition hover:brightness-110 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {primaryLabel}
          </Link>
          <a
            href={SITE.phoneHref}
            className="inline-flex min-h-12 items-center text-base font-semibold text-white underline decoration-white/40 underline-offset-4"
          >
            Call {SITE.phone}
          </a>
        </div>
      )}
    </div>
  );

  if (kind === "split") {
    return (
      <section className="relative isolate overflow-hidden bg-navy-900">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="flex items-center px-5 pb-12 pt-32 sm:px-8 lg:min-h-[520px] lg:pb-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-12 lg:pt-36">
            {text}
          </div>
          <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-full">
            <Image
              src={image!}
              alt={imageAlt ?? ""}
              fill
              priority
              quality={75}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: position }}
            />
          </div>
        </div>
      </section>
    );
  }

  if (kind === "overlay") {
    return (
      <section className="relative isolate overflow-hidden bg-navy-900">
        <Image
          src={image!}
          alt={imageAlt ?? ""}
          fill
          priority
          quality={75}
          sizes="100vw"
          className="-z-10 object-cover"
          style={{ objectPosition: position }}
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(90deg, rgba(12,31,63,0.94) 0%, rgba(12,31,63,0.80) 42%, rgba(12,31,63,0.30) 85%)",
          }}
          aria-hidden
        />
        {/* On phones the text spans the whole photograph, so darken it evenly. */}
        <div className="absolute inset-0 -z-10 bg-navy-900/55 lg:hidden" aria-hidden />
        <div className="relative mx-auto flex min-h-[460px] w-full max-w-7xl flex-col justify-center px-5 pb-14 pt-32 sm:px-6 lg:min-h-[520px] lg:pb-20 lg:pt-36">
          {text}
        </div>
      </section>
    );
  }

  return (
    <section className="relative isolate overflow-hidden bg-navy-900">
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-32 sm:px-6 lg:pb-16 lg:pt-36">{text}</div>
    </section>
  );
}
