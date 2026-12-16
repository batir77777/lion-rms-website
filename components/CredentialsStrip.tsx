import { ASSESSOR, MEMBERSHIPS, QUALIFICATIONS } from "@/lib/site";

/*
 * The lead consultant's verified memberships and qualifications, shown as a
 * band beneath a service page's hero. Opt-in per category (`showCredentials`
 * in lib/site.ts).
 *
 * It reads MEMBERSHIPS and QUALIFICATIONS, the same arrays that feed the
 * homepage, About, Contact and footer badge strips and the Person JSON-LD, so
 * it can never show a credential the rest of the site does not. To add or
 * correct a credential, change those arrays — not this component. In
 * particular it carries no company accreditation, scheme registration or
 * BAFE wording, and ASSURANCES (PI insurance) are deliberately not included:
 * this is a statement about the individual's professional standing.
 */
export default function CredentialsStrip() {
  return (
    <section aria-label="Professional credentials" className="bg-slate-100">
      <div className="mx-auto max-w-7xl px-5 py-4 sm:px-6 sm:py-6">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-slate-700">
          Led by {ASSESSOR.name}
        </p>
        <ul className="flex flex-wrap gap-1.5 sm:gap-2">
          {MEMBERSHIPS.map((m) => (
            <li
              key={m.abbr}
              title={m.fullName}
              className="rounded-full border border-slate-300 bg-white px-3 py-1 text-sm font-semibold text-navy-900 sm:px-3.5 sm:py-1.5"
            >
              {m.abbr} &mdash; {m.grade}
            </li>
          ))}
          {QUALIFICATIONS.map((q) => (
            <li
              key={q.name}
              className="rounded-full border border-slate-300 bg-white px-3 py-1 text-sm font-semibold text-navy-900 sm:px-3.5 sm:py-1.5"
            >
              {q.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
