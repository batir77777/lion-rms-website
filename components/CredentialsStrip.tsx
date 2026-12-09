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
    <section aria-label="Professional credentials" className="border-y border-slate-100 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">
          Led by {ASSESSOR.name}
        </p>
        <ul className="flex flex-wrap gap-2">
          {MEMBERSHIPS.map((m) => (
            <li
              key={m.abbr}
              title={m.fullName}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-navy-700 shadow-sm"
            >
              {m.abbr} &mdash; {m.grade}
            </li>
          ))}
          {QUALIFICATIONS.map((q) => (
            <li
              key={q.name}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-navy-700 shadow-sm"
            >
              {q.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
