import { PROCESS_STEPS } from "@/lib/site";

/*
 * ProcessSteps — the four-step process, as a static server component in the
 * approved design: numbered, ruled, no animation and no client JavaScript.
 * It reads PROCESS_STEPS, the same array the previous ProcessTimeline used, so
 * the wording is unchanged and cannot drift from it.
 *
 * Not used on the Legionella or IOSH pages: the second half of step one
 * mentions a fixed fee, which neither page states.
 */
export default function ProcessSteps({ heading = "From enquiry to action" }: { heading?: string }) {
  return (
    <section className="border-t border-slate-100 bg-white py-12 lg:py-20" aria-labelledby="process-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-teal-800">How we work</p>
        <h2 id="process-heading" className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
          {heading}
        </h2>
        <ol className="mt-10 grid gap-x-8 gap-y-7 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((s) => (
            <li key={s.n}>
              <span className="font-display text-base font-bold text-teal-800">{s.n}</span>
              <h3 className="mt-2 font-display text-xl font-bold text-navy-900">{s.title}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-slate-700">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
