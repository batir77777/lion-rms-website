import Link from "next/link";
import OnlineCourseArt from "@/components/OnlineCourseArt";
import { BUY_ONLINE, BUY_URL, ONLINE_COURSES, STARTER_PACK, onlineCoursePath, withVat } from "@/lib/online-courses";

// The four online courses as picture cards with their prices. Used on the
// homepage and on /training. Names and prices come from lib/online-courses.ts.
export default function OnlineCourseCards() {
  return (
    <div id="online-courses" className="scroll-mt-28">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Online training for your staff</h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-700">
            Short video lessons, a test and a Lion RMS certificate. Learn on a phone or computer.
          </p>
        </div>
        <Link href="/training/online-courses" className="shrink-0 text-base font-bold text-teal-800 underline decoration-teal-800/30 underline-offset-4 hover:decoration-teal-800">
          How online training works &rarr;
        </Link>
      </div>
      <ul className="mt-8 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ONLINE_COURSES.map((c) => (
          <li key={c.slug} className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
            <OnlineCourseArt slug={c.slug} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="h-40 sm:aspect-[8/5] sm:h-auto" />
            <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
              <h3 className="text-xl font-bold leading-snug text-navy-900">
                {/* The link covers the picture and the text; Buy now sits above it. */}
                <Link href={onlineCoursePath(c.slug)} className="after:absolute after:inset-0 group-hover:underline">{c.name}</Link>
              </h3>
              <p className="mt-2 text-base leading-relaxed text-slate-700">{c.audience}</p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-3 sm:block sm:pt-5">
              <p className="text-navy-900">
                <span className="text-3xl font-extrabold sm:text-4xl">£{c.price}</span>{" "}
                <span className="text-base text-slate-700">plus VAT a person (£{withVat(c.price)} including VAT)</span>
              </p>
              <div className="flex shrink-0 items-center gap-4 sm:mt-4">
                {BUY_ONLINE && (
                  <a href={BUY_URL} aria-label={`Buy now: ${c.name}`} className="relative z-10 inline-flex min-h-11 items-center rounded-full bg-teal-700 px-5 py-2.5 text-base font-bold text-white transition hover:bg-teal-800">
                    Buy now
                  </a>
                )}
                <span aria-hidden className="hidden text-base font-bold sm:inline text-teal-800">See course</span>
              </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-base leading-relaxed text-slate-700">
        <strong className="font-bold text-navy-900">{STARTER_PACK.title}.</strong> 10% off when you buy 25 or more places in one order. These are our own awareness courses, not IOSH courses.
      </p>
    </div>
  );
}
