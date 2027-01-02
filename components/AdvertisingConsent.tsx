"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONSENT_CHANGE, readAdvertisingChoice, setAdvertisingChoice, syncAdvertisingPixel } from "@/lib/advertising-measurement";

export default function AdvertisingConsent() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function refresh() {
      try { syncAdvertisingPixel(); } catch { /* measurement is optional; leave the site usable */ }
      setOpen(readAdvertisingChoice() === null);
      setReady(true);
    }
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);
    window.addEventListener(CONSENT_CHANGE, refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener(CONSENT_CHANGE, refresh);
    };
  }, []);

  function choose(choice: "allow" | "deny") {
    setAdvertisingChoice(choice);
    setOpen(false);
  }

  return (
    <>
      <button id="advertising-choices" type="button" onClick={() => setOpen(true)}
        className="text-sm text-slate-300 underline underline-offset-2 hover:text-white">
        Advertising cookie settings
      </button>
      {ready && open && (
        <section aria-label="Advertising cookie choices"
          className="fixed inset-x-3 bottom-[calc(5rem+env(safe-area-inset-bottom,0px))] z-[90] mx-auto max-h-[calc(100dvh-6rem)] max-w-xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 text-slate-800 shadow-xl md:bottom-5 md:p-5">
          <h2 className="font-semibold text-slate-900">Optional advertising measurement</h2>
          <p className="mt-2 text-sm leading-relaxed">
            With your permission, OpenAI advertising measurement uses cookies and may match hashed contact details
            to understand which ChatGPT ads lead to enquiries. Rejecting does not affect our website or services.
            You can change your choice at any time. <Link href="/privacy" className="font-medium text-teal-700 underline">Privacy policy</Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => choose("allow")}
              className="flex-1 rounded-lg border border-slate-800 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100">
              Allow measurement
            </button>
            <button type="button" onClick={() => choose("deny")}
              className="flex-1 rounded-lg border border-slate-800 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100">
              Reject optional cookies
            </button>
          </div>
        </section>
      )}
    </>
  );
}
