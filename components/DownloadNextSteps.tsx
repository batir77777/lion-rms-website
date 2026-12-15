import Link from "next/link";
import type { DownloadNextSteps as Data } from "@/lib/download-next-steps";

/*
 * "What a record cannot tell you" panel, shown under the download buttons on a
 * free template page. Plain server component: no client JS, no cookies, no
 * tracking. Links are ordinary internal links; the enquiry link carries only the
 * utm_* fields the contact form already understands, plus a form preset.
 */
export default function DownloadNextSteps({ data, slug }: { data: Data; slug: string }) {
  const enquiryHref =
    `/contact?service=${data.enquiryService}` +
    `&utm_source=download&utm_medium=resource&utm_campaign=${encodeURIComponent(slug)}`;

  return (
    <section
      aria-labelledby="next-steps-heading"
      className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 print:hidden"
    >
      <h2 id="next-steps-heading" className="text-xl font-extrabold leading-snug text-navy-900">
        {data.heading}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">{data.lead}</p>

      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.steps.map((step) => (
          <li key={step.href} className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="text-sm font-bold text-navy-900">{step.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.text}</p>
            <Link
              href={step.href}
              className="mt-3 inline-block text-sm font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              {step.cta}
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-5">
        <Link
          href={enquiryHref}
          className="inline-flex items-center rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          {data.enquiryLabel}
        </Link>
      </p>
    </section>
  );
}
