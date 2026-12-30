import Image from "next/image";

/*
 * One photograph for each online course. Free Unsplash photographs, recorded in
 * public/img/IMAGE-CREDITS.md. They are decoration, because the course name is
 * always written next to them, so the alt text is empty.
 */
export default function OnlineCourseArt({ slug, sizes, className = "" }: { slug: string; sizes: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-slate-800 ${className}`}>
      <Image src={`/img/training/${slug}.jpg`} alt="" fill sizes={sizes} className="object-cover" />
    </div>
  );
}
