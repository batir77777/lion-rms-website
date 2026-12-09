import Link from "next/link";

export interface NewsServiceItem {
  slug: string;
  title: string;
  short: string;
}

// Related-services block at the foot of a news item.
//
// Deliberately restrained. A news item is a report of something that happened,
// often to someone who was hurt, and the block that follows it must not read as
// a sales pitch. So: no urgency, no "act now", a plain statement of what Lion
// RMS does, and one quiet button. For reports of prosecutions, enforcement and
// recalls (`reserved`) the button is an outline rather than a solid fill and no
// phone number is pushed — the page offers the services and gets out of the way.
export default function NewsServices({
  services,
  reserved,
  phone,
}: {
  services: NewsServiceItem[];
  reserved: boolean;
  phone: string;
}) {
  if (services.length === 0) return null;

  return (
    <section
      aria-labelledby="news-services-heading"
      className="mt-12 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8"
    >
      <h2 id="news-services-heading" className="text-lg font-extrabold text-navy-900">
        Related services
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
        Lion Risk Management Solutions provides support in the areas this report touches on.
      </p>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {services.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}`}
              className="group block h-full rounded-xl border border-slate-200 bg-white p-4 transition hover:border-teal-300 hover:shadow-sm"
            >
              <span className="block text-sm font-bold text-teal-700 group-hover:text-teal-800">
                {s.title}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-slate-600">{s.short}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Link
          href="/contact"
          className={
            reserved
              ? "inline-flex items-center rounded-full border border-teal-700 px-5 py-2.5 text-sm font-semibold text-teal-800 transition hover:bg-teal-50"
              : "inline-flex items-center rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
          }
        >
          Request a Consultation
        </Link>
        {!reserved && <span className="text-sm text-slate-600">or call {phone}</span>}
      </div>
    </section>
  );
}
