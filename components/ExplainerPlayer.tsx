"use client";

import { useRef, useState } from "react";

/*
 * Click-to-play video player for the explainer videos.
 *
 * - Never autoplays. Nothing starts until the visitor presses the play button
 *   (or the native play control once it appears).
 * - preload="none": the browser requests no video bytes until play. Only the
 *   small poster image loads with the page, at a fixed width and height so it
 *   cannot shift the layout.
 * - Native controls, shown from the first play. The browser's own player is the
 *   most accessible option: keyboard operation, captions menu, full-screen and
 *   speed controls all work without custom code.
 * - Captions are a <track> in the page, on by default once playing.
 * - Without JavaScript the poster shows and the section's <noscript> link
 *   offers the MP4 directly.
 */
export default function ExplainerPlayer({
  title,
  src,
  poster,
  posterWidth,
  posterHeight,
  captions,
  durationLabel,
}: {
  title: string;
  src: string;
  poster: string;
  posterWidth: number;
  posterHeight: number;
  captions: string;
  durationLabel: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function start() {
    setStarted(true);
    const v = videoRef.current;
    if (!v) return;
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
    v.focus();
  }

  return (
    <div className="relative overflow-hidden rounded-[18px] border border-navy-900/10 bg-navy-900 shadow-[0_18px_40px_-20px_rgba(12,31,63,0.5)]">
      <video
        ref={videoRef}
        className="block aspect-video h-auto w-full bg-navy-900"
        width={posterWidth}
        height={posterHeight}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        onPlay={() => setStarted(true)}
        aria-label={`Video: ${title} (${durationLabel}, with captions and transcript)`}
      >
        <source src={src} type="video/mp4" />
        <track kind="captions" src={captions} srcLang="en-GB" label="English (UK)" default />
        <p data-pagefind-ignore>
          Your browser cannot play this video. A full transcript follows below.
        </p>
      </video>
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={`Play video: ${title}. ${durationLabel}, with captions.`}
          className="group absolute inset-0 flex items-end justify-end p-4 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-teal-300 sm:p-5"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-navy-900 shadow-[0_6px_20px_rgba(0,0,0,0.35)] transition group-hover:scale-105 sm:h-[4.5rem] sm:w-[4.5rem] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="ml-1 h-7 w-7 sm:h-8 sm:w-8">
              <path fill="currentColor" d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
