import Link from "next/link";
import { COVERAGE_LINE, CTA_PRIMARY_LABEL, SITE } from "@/lib/site";

/*
 * EnquiryBand — the closing call to action on every service, sector and
 * case-study page, in the homepage's navy enquiry-band style: a short heading,
 * one primary button that opens the contact form (with the service already
 * chosen where the page names one), and direct call, WhatsApp and email links.
 *
 * It is deliberately links rather than an inline form. The contact form posts
 * to the enquiry service and reads the page's query string; repeating it on
 * every page would duplicate that behaviour for no change in what a visitor can
 * do, so the band hands over to /contact instead. The copy makes no promise of
 * a price, a turnaround or a same-day reply.
 */
export default function EnquiryBand({
  heading,
  body,
  href = "/contact",
  label = CTA_PRIMARY_LABEL,
  id,
}: {
  heading: string;
  body: string;
  href?: string;
  label?: string;
  id?: string;
}) {
  return (
    <section id={id} className="relative isolate overflow-hidden bg-navy-900" aria-labelledby={id ? `${id}-heading` : undefined}>
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
          <div>
            <h2 id={id ? `${id}-heading` : undefined} className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white">{body}</p>
            <p className="mt-5 text-base font-semibold text-teal-300">{COVERAGE_LINE}</p>
          </div>
          <div className="rounded-[20px] bg-white p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)] sm:p-8">
            <Link
              href={href}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-teal-700 px-8 py-3.5 text-base font-bold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              {label} &rarr;
            </Link>
            <ul className="mt-5 space-y-3 text-base font-semibold text-navy-900">
              <li>
                <a href={SITE.phoneHref} className="underline decoration-slate-300 underline-offset-4 hover:decoration-navy-900">
                  Call {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/447766317818"
                  className="underline decoration-slate-300 underline-offset-4 hover:decoration-navy-900"
                >
                  WhatsApp {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="underline decoration-slate-300 underline-offset-4 hover:decoration-navy-900">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
