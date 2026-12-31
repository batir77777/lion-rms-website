import Link from "next/link";
import { PRICES_PATH, getAssessmentPrice, priceWithVat } from "@/lib/prices";

/* One line on a service page: the starting price and a link to /prices. */
export default function PriceNote({ id }: { id: string }) {
  const p = getAssessmentPrice(id);
  if (!p) return null;
  return (
    <aside aria-label="Price" className="mt-10 flex flex-col items-start gap-4 rounded-[18px] border border-teal-200 bg-teal-50/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
      <div>
        <p className="text-xl font-bold text-navy-900">
          {p.name}: from £{p.from} plus VAT <span className="font-semibold text-slate-700">(£{priceWithVat(p.from)} including VAT)</span>
        </p>
        <p className="mt-1.5 text-[17px] leading-relaxed text-slate-700">The final price depends on your premises and what needs to be assessed. You see it before you decide.</p>
      </div>
      <Link href={PRICES_PATH} className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-teal-700 px-6 py-2.5 text-base font-bold text-white transition hover:bg-teal-800">
        See our prices
      </Link>
    </aside>
  );
}
