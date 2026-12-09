import type { NewsImage } from "@/lib/news-images";
import { ILLUSTRATION_CAPTION } from "@/lib/news-images";

// Featured image for a news item (lib/news-images.ts is the closed library).
//
// Plain <img> with a pre-generated WebP srcset rather than next/image: the
// files are already optimised and sized at build time, so nothing is optimised
// per request, and there is no image-optimisation usage to pay for.
//
// - width/height are set so the box is reserved before the file arrives
//   (no layout shift).
// - It is the first large element on the page, so it loads eagerly with high
//   priority; there is no lazy-loaded hero to delay the largest paint.
// - Every illustration is labelled twice: a small "Illustration" tag on the
//   picture, and a caption beneath it, so it cannot be mistaken for a
//   photograph of the incident being reported.
export default function NewsFeaturedImage({ image, alt }: { image: NewsImage; alt: string }) {
  const sorted = [...image.variants].sort((a, b) => a.width - b.width);
  const fallback = sorted[sorted.length - 1];
  const isIllustration = image.kind === "illustration";

  return (
    <figure className="mx-auto max-w-4xl px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-navy-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={fallback.src}
          srcSet={sorted.map((v) => `${v.src} ${v.width}w`).join(", ")}
          sizes="(min-width: 896px) 832px, calc(100vw - 2rem)"
          width={image.width}
          height={image.height}
          alt={alt}
          decoding="async"
          fetchPriority="high"
          className="block aspect-[16/9] h-auto w-full object-cover sm:aspect-[2/1]"
        />
        {isIllustration && (
          <span
            aria-hidden
            className="absolute bottom-3 left-3 rounded-full bg-navy-900/80 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-teal-100 backdrop-blur-sm"
          >
            Illustration
          </span>
        )}
      </div>
      <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-500">
        {isIllustration ? ILLUSTRATION_CAPTION : image.credit}
      </figcaption>
    </figure>
  );
}
