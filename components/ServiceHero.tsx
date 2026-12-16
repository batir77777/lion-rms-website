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
 *   split    A navy hero with the text beside the photograph, which sits in a
 *            rounded frame inside the same container as the text. For a bright
 *            photograph (a white wall, a pale interior), which an overlay
 *            would wash out or hide behind the headline. The photograph is
 *            framed, not bled to the edge, so nothing in it can slide under
 *            the fixed header or off the side of the screen, and it lines up
 *            with the headline. Stacks on phones and tablets.
 *   compact  No photograph. Index pages, case-study detail, contact. With
 *            `accent` (service pages only) a quiet decorative panel fills the
 *            right of a wide screen so the text is not left floating in an
 *            empty navy band.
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
  accent = false,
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
  /* Compact variant only: balance the right of a wide screen (service pages). */
  accent?: boolean;
  children?: React.ReactNode;
}) {
  const kind: HeroVariant = image ? (variant ?? "overlay") : "compact";
  const paragraphs = Array.isArray(body) ? body : [body];

  const text = (
    <div className={accent && kind === "compact" ? "max-w-3xl" : "max-w-2xl"}>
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
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-12 pt-32 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-14 lg:pb-16 lg:pt-36">
          {text}
          {/* Framed, in the same container as the text. 4:3 is the photograph's
              own shape, so on a wide screen nothing is cropped; the wider,
              shorter frame on tablets crops from the bottom, never the top,
              because the EXIT sign sits near the top of the picture. */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-navy-800 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/15 md:aspect-[16/9] lg:aspect-[4/3]">
            <Image
              src={image!}
              alt={imageAlt ?? ""}
              fill
              priority
              quality={75}
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw"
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

  if (accent) {
    return (
      <section className="relative isolate overflow-hidden bg-navy-900">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-12 pt-32 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.42fr)] lg:items-center lg:gap-14 lg:pb-16 lg:pt-36">
          {text}
          <div
            aria-hidden
            className="relative hidden h-[320px] overflow-hidden rounded-[18px] ring-1 ring-white/10 lg:block"
            style={{
              background:
                "radial-gradient(120% 90% at 100% 0%, rgba(20,184,166,0.28) 0%, rgba(20,184,166,0) 60%), linear-gradient(160deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 55%)",
            }}
          >
            <svg viewBox="0 0 200 200" className="absolute -bottom-16 -right-16 h-[110%] w-[110%] text-teal-300/25" fill="none" stroke="currentColor" strokeWidth="1">
              <circle cx="100" cy="100" r="30" />
              <circle cx="100" cy="100" r="55" />
              <circle cx="100" cy="100" r="80" />
              <circle cx="100" cy="100" r="105" />
            </svg>
            <span className="absolute left-6 top-6 h-1 w-14 rounded-full bg-teal-400" />
          </div>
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
