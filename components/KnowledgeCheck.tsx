"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { QuizQuestion } from "@/lib/videos";

/*
 * Three-question knowledge check with immediate feedback.
 *
 * Feedback appears the moment an answer is chosen, in a polite live region so
 * screen readers announce it. Each question locks once answered, so the score
 * cannot be gamed by clicking through the options; "Try again" resets all three.
 *
 * It records nothing. No cookies, no storage, no analytics events and no
 * request leaves the page: the state lives in this component and is gone when
 * the visitor leaves. The privacy page's statement that the site sets no
 * cookies stays true.
 *
 * Without JavaScript the questions still render, and the <noscript> note gives
 * the answers.
 */
export default function KnowledgeCheck({
  questions,
  quoteHref,
  quoteLabel,
  enquiryHref,
  footnote,
  headingLevel = 3,
}: {
  /* 3 under a section heading (the service page); 2 where no section heading precedes it. */
  headingLevel?: 2 | 3;
  questions: readonly QuizQuestion[];
  quoteHref: string;
  quoteLabel: string;
  enquiryHref: string;
  /* Overrides the default line under the quiz (England and Wales, fire risk assessment). */
  footnote?: string;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const firstRef = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLParagraphElement>(null);

  const answered = answers.filter((a) => a !== null).length;
  const done = answered === questions.length;
  const score = answers.reduce<number>((n, a, i) => (a === questions[i].correct ? n + 1 : n), 0);

  function choose(q: number, option: number) {
    if (answers[q] !== null) return;
    setAnswers((prev) => prev.map((a, i) => (i === q ? option : a)));
  }

  function reset() {
    setAnswers(questions.map(() => null));
    requestAnimationFrame(() => firstRef.current?.focus());
  }

  return (
    <section
      id="knowledge-check"
      aria-labelledby="knowledge-check-heading"
      className="rounded-[18px] border border-navy-200 border-t-4 border-t-teal-600 bg-navy-50 p-5 sm:p-7"
    >
      <Heading id="knowledge-check-heading" className="text-xl font-extrabold text-navy-900 sm:text-2xl">
        Test your understanding
      </Heading>
      <p className="mt-1 max-w-2xl text-[17px] leading-relaxed text-slate-700">
        Three quick questions on the video. You get feedback as you answer. Nothing is recorded or sent anywhere.
      </p>

      <form onSubmit={(e) => e.preventDefault()} className="mt-6 space-y-7">
        {questions.map((q, qi) => {
          const chosen = answers[qi];
          const isRight = chosen !== null && chosen === q.correct;
          return (
            <fieldset key={q.question} className="min-w-0">
              <legend className="mb-3 text-[17px] font-bold leading-snug text-navy-900">
                {qi + 1}. {q.question}
              </legend>
              <div className="space-y-2">
                {q.options.map((opt, oi) => (
                  <label
                    key={opt}
                    className={`flex min-h-12 items-start gap-3 rounded-xl border bg-white px-4 py-3 text-[17px] leading-snug text-slate-800 ${
                      chosen === null ? "cursor-pointer hover:border-navy-900" : "cursor-default"
                    } ${chosen === oi ? "border-2 border-navy-900" : "border-navy-200"}`}
                  >
                    <input
                      ref={qi === 0 && oi === 0 ? firstRef : undefined}
                      type="radio"
                      name={`kc-q${qi + 1}`}
                      value={oi}
                      checked={chosen === oi}
                      disabled={chosen !== null}
                      onChange={() => choose(qi, oi)}
                      className="mt-1 h-5 w-5 flex-none accent-navy-900"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
              <div aria-live="polite" className="mt-2">
                {chosen !== null && (
                  <p
                    className={`rounded-xl border-l-4 px-4 py-3 text-[16px] leading-relaxed ${
                      isRight
                        ? "border-green-800 bg-green-50 text-green-900"
                        : "border-red-800 bg-red-50 text-red-900"
                    }`}
                  >
                    <strong className="block">{isRight ? "Correct" : "Not quite"}</strong>
                    {isRight ? q.whenCorrect : q.whenWrong}
                  </p>
                )}
              </div>
            </fieldset>
          );
        })}
      </form>

      <p ref={summaryRef} role="status" aria-live="polite" tabIndex={-1} className="mt-5 text-lg font-bold text-navy-900">
        {done ? `You scored ${score} out of ${questions.length}.` : ""}
      </p>

      {done && (
        <div className="mt-4 rounded-xl border border-navy-200 bg-white p-5">
          <p className="max-w-2xl text-[17px] leading-relaxed text-slate-700">
            Every building is different. If you would like to talk through the fire risk assessment for your own premises, get in touch.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href={quoteHref}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-teal-700 px-6 py-3 text-base font-bold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              {quoteLabel} &rarr;
            </Link>
            <Link
              href={enquiryHref}
              className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-navy-900 bg-white px-6 py-3 text-base font-bold text-navy-900 transition hover:bg-navy-50 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Ask a question first
            </Link>
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-12 items-center justify-center rounded-full px-4 py-3 text-base font-semibold text-navy-900 underline decoration-slate-300 underline-offset-4 hover:decoration-navy-900 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      <p className="mt-6 text-sm leading-relaxed text-slate-600">
        {footnote ??
          "General information for England and Wales. Different legislation applies in Scotland and Northern Ireland. This is not a fire risk assessment and is not advice on any particular premises."}
      </p>
      <noscript>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          This quiz needs JavaScript. Answers:{" "}
          {questions.map((q, i) => `${i + 1}, ${q.options[q.correct]}`).join("; ")}.
        </p>
      </noscript>
    </section>
  );
}
