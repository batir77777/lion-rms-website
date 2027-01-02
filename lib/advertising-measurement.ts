// OpenAI Ads measurement is strictly opt-in, and only on the public Lion RMS site.
const PIXEL_ID = "7dKSPSb24k144nJucqtsgn";
const SDK_URL = "https://bzrcdn.openai.com/sdk/oaiq.min.js";
const KEY = "lionrms-ads-consent-v1";
const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
export const CONSENT_CHANGE = "lionrms-ad-consent-change";

type Choice = "allow" | "deny";
type Queue = ((...args: unknown[]) => void) & { q?: unknown[][] };
type PixelWindow = Window & { oaiq?: Queue };
let sessionChoice: Choice | null = null;
let initialized = false;
let queued: Queue | undefined;

function pixelWindow() { return window as PixelWindow; }
function publicSite() {
  return typeof window !== "undefined" &&
    window.location.protocol === "https:" &&
    ["www.lionrms.uk", "lionrms.uk"].includes(window.location.hostname);
}

export function readAdvertisingChoice(): Choice | null {
  if (typeof window === "undefined") return null;
  if (sessionChoice !== null) return sessionChoice;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return sessionChoice;
    const value = JSON.parse(raw);
    if ((value.choice === "allow" || value.choice === "deny") &&
        typeof value.expires === "number" && value.expires > Date.now()) {
      return value.choice;
    }
    window.localStorage.removeItem(KEY);
    return null;
  } catch { return sessionChoice; }
}

function stopPixel() {
  if (typeof window === "undefined") return;
  const w = pixelWindow();
  // If the SDK is still downloading, discard queued measurements on withdrawal.
  if (w.oaiq === queued && queued?.q) queued.q.length = 0;
  try { w.oaiq?.("consent", false); } catch { /* still remove known cookies */ }
  // Also remove known first-party measurement cookies if the SDK is not loaded.
  for (const name of ["__oppref", "__obref"]) {
    if (document.cookie.split(";").some((cookie) => cookie.trim().startsWith(name + "="))) {
      document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax; Secure";
    }
  }
  if (w.oaiq === queued) initialized = false;
}

export function syncAdvertisingPixel() {
  if (!publicSite()) return;
  if (readAdvertisingChoice() !== "allow") {
    stopPixel();
    return;
  }
  const w = pixelWindow();
  if (!w.oaiq) {
    const q: Queue = (...args: unknown[]) => { q.q?.push(args); };
    q.q = [];
    queued = q;
    w.oaiq = q;
    const script = document.createElement("script");
    script.async = true;
    script.src = SDK_URL;
    // Do not allow a blocked/failed SDK to interrupt a website enquiry.
    script.onerror = () => {
      if (w.oaiq === q) { delete w.oaiq; initialized = false; queued = undefined; }
      script.remove();
    };
    document.head.appendChild(script);
  }
  w.oaiq("consent", true);
  if (!initialized) {
    w.oaiq("init", { pixelId: PIXEL_ID });
    initialized = true;
  }
}

export function setAdvertisingChoice(choice: Choice) {
  sessionChoice = choice;
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ choice, expires: Date.now() + MAX_AGE }));
    sessionChoice = null;
  } catch {
    // If saving a denial fails, also try to remove any previously stored allowance.
    if (choice === "deny") {
      try { window.localStorage.removeItem(KEY); } catch { /* choice remains denied for this page */ }
    }
  }
  try { syncAdvertisingPixel(); } catch { /* the consent choice is still effective for future events */ }
  window.dispatchEvent(new Event(CONSENT_CHANGE));
}

/** Called once, solely after the contact provider confirms the enquiry succeeded. */
export function measureSuccessfulEnquiry() {
  if (!publicSite() || readAdvertisingChoice() !== "allow") return;
  try {
    syncAdvertisingPixel();
    pixelWindow().oaiq?.("measure", "lead_created", { type: "customer_action" }, { opt_out: true });
  } catch { /* Measurement must not turn a successful enquiry into a failure. */ }
}
