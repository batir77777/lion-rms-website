import Image from "next/image";
import Link from "next/link";
import PlatformCtas from "@/components/PlatformCtas";
import { PLATFORM_PATH } from "@/lib/site";
import { PLATFORM_HOME } from "@/lib/platform";
import { PLATFORM_EXPLAINER } from "@/lib/videos";

/*
 * The homepage introduction to the Lion RMS platform. The video itself stays on
 * the platform page; here its still frame links to it, so the homepage loads no
 * video bytes.
 */
export default function PlatformHomeSection() {
  return (
    <section id="compliance-platform" className="bg-navy-900 py-14 lg:py-20" aria-labelledby="home-platform-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-teal-300">{PLATFORM_HOME.eyebrow}</p>
          <h2 id="home-platform-heading" className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            {PLATFORM_HOME.heading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white">{PLATFORM_HOME.body}</p>
          <ul className="mt-5 grid gap-2 text-base font-semibold text-white sm:grid-cols-2">
            {PLATFORM_HOME.points.map((p) => (
              <li key={p} className="flex gap-2">
                <span aria-hidden className="text-teal-300">&#10003;</span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <PlatformCtas tone="dark" />
          </div>
        </div>
        <Link
          href={`${PLATFORM_PATH}#video`}
          className="group relative block overflow-hidden rounded-[18px] ring-1 ring-white/15 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Image
            src={PLATFORM_EXPLAINER.poster}
            alt={`Watch the ${PLATFORM_EXPLAINER.durationSeconds}-second video: ${PLATFORM_EXPLAINER.title}`}
            width={PLATFORM_EXPLAINER.posterWidth}
            height={PLATFORM_EXPLAINER.posterHeight}
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="h-auto w-full"
          />
          <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-white px-5 py-3 text-base font-bold text-navy-900 shadow-lg transition group-hover:scale-105">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
              <path fill="currentColor" d="M8 5v14l11-7z" />
            </svg>
            Watch the video
          </span>
        </Link>
      </div>
    </section>
  );
}
