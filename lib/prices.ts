// Starting prices for the three assessments, set by the director on 31 December 2026.
//
// COPY RULES
//   - These are "from" prices, for small and simple premises. Never show one
//     without "from", or without the words that say the final price depends on
//     the premises and the scope.
//   - Always show the price with VAT too. Private landlords are customers here.
//   - This is the only place the figures are written. Pages read them from here.

export const PRICES_PATH = "/prices";

export interface AssessmentPrice {
  id: string;
  name: string;
  /** Pounds, before VAT. */
  from: number;
  who: string;
  covers: string[];
  href: string;
  enquiryHref: string;
}

export const ASSESSMENT_PRICES: AssessmentPrice[] = [
  {
    id: "fire",
    name: "Fire risk assessment",
    from: 245,
    who: "For businesses, landlords, and the shared parts of blocks of flats and HMOs",
    covers: [
      "Escape routes, fire doors we can see, alarms, lighting and signs",
      "How a fire could start, and who would be at risk",
      "What to put right, in order of priority",
    ],
    href: "/services/fire-safety",
    enquiryHref: "/contact?service=fire-risk-assessment",
  },
  {
    id: "health-safety",
    name: "Health and safety risk assessment",
    from: 235,
    who: "For offices, shops and other workplaces",
    covers: [
      "The hazards in your work and your premises",
      "Who could be harmed, and what you already do about it",
      "What else is needed, in order of priority",
    ],
    href: "/services/health-safety",
    enquiryHref: "/contact?service=health-safety",
  },
  {
    id: "legionella",
    name: "Legionella risk assessment",
    from: 225,
    who: "For landlords and workplaces with hot and cold water systems",
    covers: [
      "Water tanks, heaters, pipework, taps and showers",
      "Where bacteria could grow, and who could breathe in the spray",
      "What to do to keep the risk low, in order of priority",
    ],
    href: "/services/legionella-risk-assessment",
    enquiryHref: "/contact?service=legionella-risk-assessment",
  },
];

export const getAssessmentPrice = (id: string) => ASSESSMENT_PRICES.find((p) => p.id === id);

/** The price with 20% VAT, without pence when there are none. */
export const priceWithVat = (net: number) => {
  const total = Math.round(net * 120) / 100;
  return Number.isInteger(total) ? String(total) : total.toFixed(2);
};
