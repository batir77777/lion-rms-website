import Link from "next/link";
import { PLATFORM_PATH } from "@/lib/site";

/*
 * The short "there is a platform behind this" block on service pages that do
 * not already carry their own digital-records pointer. One wording per
 * discipline, so a fire page does not talk about health and safety audits and
 * the reverse. It claims only what the platform page lists as available.
 */
const COPY = {
  "fire-safety": {
    title: "Keep fire safety actions and records in one place",
    body: "The Lion RMS platform helps you track the actions, certificates and due dates that follow a fire risk assessment, across one building or many.",
  },
  "fire-safety-consultancy": {
    title: "Manage fire safety across your premises",
    body: "The Lion RMS platform helps you see outstanding fire safety actions, evidence and due dates for each of your sites.",
  },
  "health-safety": {
    title: "Manage health and safety compliance in one place",
    body: "The Lion RMS platform helps you keep risk assessments, inspection findings, corrective actions and evidence together, site by site.",
  },
  "compliance-support": {
    title: "The Lion RMS compliance platform",
    body: "Our digital platform brings sites, assessments, actions and evidence together, so you can see what is outstanding and what is due next.",
  },
} as const;

export default function PlatformCrossLink({ slug }: { slug: string }) {
  const copy = COPY[slug as keyof typeof COPY];
  if (!copy) return null;
  return (
    <aside aria-label="Lion RMS platform" className="mt-14 rounded-2xl border border-navy-200 bg-navy-50 p-7">
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">Compliance Platform</p>
          <h2 className="mt-1.5 text-lg font-bold text-navy-900">{copy.title}</h2>
          <p className="mt-1.5 max-w-xl text-base leading-relaxed text-slate-700">{copy.body}</p>
        </div>
        <Link
          href={PLATFORM_PATH}
          className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Explore the Platform &rarr;
        </Link>
      </div>
    </aside>
  );
}
