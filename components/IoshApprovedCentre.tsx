import Image from "next/image";
import { IOSH_BRANDING, hasIoshApprovedCentreBranding, type IoshBranding } from "@/lib/training";

/*
 * The IOSH Approved Centre mark and number.
 *
 * Renders NOTHING unless IOSH has supplied both the logo and the Approved
 * Centre Number (see IOSH_BRANDING in lib/training.ts). There is no fallback
 * image, no text-only version, and no redrawn logo: an unofficial or
 * approximated IOSH logo is a trademark breach, and "IOSH Approved Centre"
 * without the number it is meant to accompany is an unsupported claim.
 *
 * Use it on the IOSH course page only. IOSH's Training Provider Handbook
 * allows the logo alongside the relevant IOSH course, not as an endorsement of
 * the company or its other services, so it must not be added to the header,
 * footer, homepage card or any consultancy page.
 *
 * `branding` is a prop so the tests can drive both states without editing the
 * real configuration.
 */
export default function IoshApprovedCentre({
  branding = IOSH_BRANDING,
}: {
  branding?: IoshBranding;
}) {
  if (!hasIoshApprovedCentreBranding(branding) || !branding.logo) return null;
  const { logo, approvedCentreNumber } = branding;
  return (
    <figure className="flex flex-wrap items-center gap-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="h-auto w-40 sm:w-48" />
      <figcaption className="text-sm leading-relaxed text-slate-600">
        <span className="block font-semibold text-navy-900">IOSH Approved Centre</span>
        <span className="block">Approved Centre Number: {approvedCentreNumber}</span>
      </figcaption>
    </figure>
  );
}
