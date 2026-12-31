"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { SITE } from "@/lib/site";

/*
 * The optional "email me new checklists" box on the free download pages
 * (31 December 2026, director's decision).
 *
 *   - Optional. The downloads never wait for it, and it sits below them.
 *   - Marketing by email needs a clear yes (PECR), so the tick box starts empty
 *     and the form does not send without it. The words the person agreed to go
 *     with the form, as the record of the yes.
 *   - Sent through Formspree, like the contact form. Nothing is stored on the
 *     visitor's device. Section 5 of app/privacy/page.tsx describes this: change
 *     them together.
 */
export const AGREE =
  "Yes, email me new free checklists, safety tips, and news about Lion RMS services and training. I can stop at any time.";

type State = "idle" | "sending" | "done";

export default function ChecklistEmails({ resource }: { resource: string }) {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState<{ field: "email" | "agree" | "send"; text: string } | null>(null);
  const done = useRef<HTMLParagraphElement>(null);
  const id = useId();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const email = form.elements.namedItem("email") as HTMLInputElement;
    const agree = form.elements.namedItem("agreed") as HTMLInputElement;
    if (!email.value.trim() || !email.checkValidity()) {
      setError({ field: "email", text: "Please type your email address, for example name@company.co.uk." });
      return email.focus();
    }
    if (!agree.checked) {
      setError({ field: "agree", text: "Please tick the box, so we know you want these emails." });
      return agree.focus();
    }
    setError(null);
    setState("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${SITE.formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
      requestAnimationFrame(() => done.current?.focus());
    } catch {
      setState("idle");
      setError({ field: "send", text: `That did not send. Please try again, or email ${SITE.email}.` });
    }
  }

  const input = "mt-1.5 block min-h-12 w-full rounded-xl border border-slate-400 bg-white px-4 text-base text-navy-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";
  const label = "block text-base font-semibold text-navy-900";

  return (
    <section aria-labelledby={`${id}-h`} className="mt-10 rounded-[18px] border border-teal-200 bg-teal-50/60 p-5 print:hidden sm:p-7">
      <h2 id={`${id}-h`} className="text-xl font-bold text-navy-900">Want more free checklists?</h2>
      {state === "done" ? (
        <p ref={done} tabIndex={-1} role="status" className="mt-2 text-[17px] leading-relaxed text-slate-700 outline-none">
          Thank you. We will email you when we have something new. To stop, reply to any of our emails or write to {SITE.email}.
        </p>
      ) : (
        <>
          <p className="mt-2 max-w-2xl text-[17px] leading-relaxed text-slate-700">
            Leave your email and we will send you new checklists and short safety tips, about once a month. This is optional. You can download everything here without it.
          </p>
          <form onSubmit={onSubmit} noValidate className="mt-5">
            <input type="hidden" name="_subject" value="Checklist emails: new sign-up" />
            <input type="hidden" name="form" value="Checklist emails" />
            <input type="hidden" name="page" value={resource} />
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-e`} className={label}>Your email</label>
                <input id={`${id}-e`} name="email" type="email" autoComplete="email" required aria-invalid={error?.field === "email"} aria-describedby={error?.field === "email" ? `${id}-x` : undefined} className={input} />
              </div>
              <div>
                <label htmlFor={`${id}-c`} className={label}>Company <span className="font-normal text-slate-700">(optional)</span></label>
                <input id={`${id}-c`} name="company" type="text" autoComplete="organization" className={input} />
              </div>
            </div>
            <label className="mt-4 flex max-w-2xl cursor-pointer items-start gap-3 text-base leading-relaxed text-slate-700">
              <input type="checkbox" name="agreed" value={AGREE} required aria-invalid={error?.field === "agree"} aria-describedby={error?.field === "agree" ? `${id}-x` : undefined} className="mt-0.5 h-6 w-6 shrink-0 accent-teal-700" />
              <span>{AGREE}</span>
            </label>
            {error && <p id={`${id}-x`} role="alert" className="mt-3 text-base font-semibold text-red-700">{error.text}</p>}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <button type="submit" disabled={state === "sending"} className="inline-flex min-h-12 items-center rounded-full bg-teal-700 px-7 py-3 text-base font-bold text-white transition hover:bg-teal-800 disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
                {state === "sending" ? "Sending…" : "Send me new checklists"}
              </button>
              <Link href="/privacy" className="inline-flex min-h-11 items-center text-base font-semibold text-navy-900 underline decoration-slate-400 underline-offset-4">How we use your email</Link>
            </div>
          </form>
        </>
      )}
    </section>
  );
}
