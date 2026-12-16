import Link from "next/link";
import { CTA_PRIMARY_LABEL } from "@/lib/site";

/*
 * AtAGlance — a short fact panel beside a page's overview, in the approved
 * design's pale-teal panel. Every row is a statement the page already makes in
 * its own text, restated as a label and a value; the panel adds no claim.
 */
export default function AtAGlance({
  rows,
  href = "/contact",
  label = CTA_PRIMARY_LABEL,
  title = "At a glance",
}: {
  rows: { label: string; value: string }[];
  href?: string;
  label?: string;
  title?: string;
}) {
  return (
    <aside aria-label={title} className="rounded-[20px] border border-teal-100 bg-teal-50 p-6 sm:p-7">
      <h3 className="font-display text-xl font-bold text-navy-900">{title}</h3>
      <dl className="mt-4 divide-y divide-teal-100 border-t border-teal-100">
        {rows.map((r) => (
          <div key={r.label} className="py-3.5">
            <dt className="text-sm font-bold uppercase tracking-[0.12em] text-teal-800">{r.label}</dt>
            <dd className="mt-1 text-[17px] leading-snug text-navy-900">{r.value}</dd>
          </div>
        ))}
      </dl>
      <Link
        href={href}
        className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-teal-700 px-6 py-3 text-base font-bold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        {label}
      </Link>
    </aside>
  );
}
