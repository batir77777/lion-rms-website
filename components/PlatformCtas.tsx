import Link from "next/link";
import { PLATFORM_PATH } from "@/lib/site";

/*
 * The three platform calls to action, in one place so their wording and
 * destinations cannot drift. There is deliberately no sign-up button: public
 * registration is not offered, so both requests go to the enquiry form.
 */
export default function PlatformCtas({
  tone,
  align = "start",
}: {
  /* "dark" for a navy background, "light" for a white or grey one. */
  tone: "dark" | "light";
  align?: "start" | "center";
}) {
  const base =
    "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-base font-bold transition focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2";
  const primary =
    tone === "dark"
      ? "bg-teal-500 text-navy-900 hover:brightness-110 focus-visible:outline-white"
      : "bg-teal-700 text-white hover:bg-teal-800 focus-visible:outline-teal-700";
  const secondary =
    tone === "dark"
      ? "border border-white/60 text-white hover:bg-white/10 focus-visible:outline-white"
      : "border-2 border-navy-900 bg-white text-navy-900 hover:bg-navy-50 focus-visible:outline-teal-700";

  return (
    <div className={`flex flex-wrap gap-3 ${align === "center" ? "justify-center" : ""}`}>
      <Link href={`${PLATFORM_PATH}#features`} className={`${base} ${primary}`}>
        Explore the Platform
      </Link>
      <Link href="/contact?service=platform-demo#enquiry-form" className={`${base} ${secondary}`}>
        Request a Demonstration
      </Link>
      <Link href="/contact?service=platform-interest#enquiry-form" className={`${base} ${secondary}`}>
        Register Your Interest
      </Link>
    </div>
  );
}
