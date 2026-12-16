import path from "path";

// ---------------------------------------------------------------------------
// Velite content-collection generation (Phase 5A, PR 3).
//
// Production builds run Velite via the `build` npm script
// (`velite build --strict --clean && next build`), which is deterministic:
// Next.js cannot start compiling until Velite has exited zero. That ordering
// matters because routes import the generated `@/.velite` output, which is
// gitignored and therefore absent from a clean checkout.
//
// `next dev` has no such step, so the watcher below is the development-only
// counterpart. Two deliberate departures from the snippet in Velite's own
// documentation:
//
//   1. Guarded on NODE_ENV rather than `process.argv.indexOf('dev')`. Next.js
//      16 no longer places "dev" in process.argv when loading this config, so
//      the documented guard silently stops firing on upgrade — and the symptom
//      ("my content edits do nothing") comes with no error to explain it.
//   2. `clean: false` in dev, so restarting the dev server doesn't wipe and
//      regenerate the whole output directory every time.
//
// The VELITE_STARTED guard is required because Next.js loads this config more
// than once; without it, two watchers write to the same output directory.
//
// The Velite webpack plugin is deliberately NOT used: Velite documents that it
// does not work correctly under Turbopack, which becomes the default bundler in
// Next.js 16, and a project carrying custom webpack config fails `next build`
// there unless it opts out. Keeping generation out of the bundler entirely
// keeps that upgrade path clear.
if (process.env.NODE_ENV === "development" && !process.env.VELITE_STARTED) {
  process.env.VELITE_STARTED = "1";
  const { build } = await import("velite");
  await build({ watch: true, clean: false });
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.resolve(),
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "images.squarespace-cdn.com" },
    ],
    qualities: [75, 85],
  },
  // ---------------------------------------------------------------------
  // Downloadable assets (Phase 5A, PR 8A).
  //
  // The LANDING PAGE is the indexed destination for every resource, never the
  // file. A PDF that outranks its own landing page strands the reader with the
  // document and none of the context that makes it safe to use — the version,
  // the review date, what must be adapted, and the fact that it does not
  // replace an assessment.
  //
  // "follow" rather than "none" so any link inside a document still counts.
  // ---------------------------------------------------------------------
  async headers() {
    return [
      // ---------------------------------------------------------------------
      // Baseline security headers for every response.
      //
      // Deliberately conservative: none of these can block a script, style,
      // font, image or form request the site makes today (it has no iframes,
      // sets no cookies, and posts its forms with fetch to Formspree).
      //
      // NOT included: a script-src / style-src content security policy. Next.js
      // emits inline bootstrap scripts and the pages carry inline JSON-LD, so a
      // restrictive policy needs per-request nonces, which would make every page
      // dynamic. That is a separate, larger change and is left out on purpose.
      //
      // HSTS has no includeSubDomains and no preload, so it cannot affect any
      // other lionrms.uk subdomain.
      // ---------------------------------------------------------------------
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
          },
        ],
      },
      {
        source: "/static/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      // Explainer videos, captions and their images (lib/videos.ts). Files are
      // versioned by name (-v1), so a changed video is a new URL and a long
      // cache lifetime can never serve a stale one. Range requests, which
      // browsers use to start playback without downloading the whole file, are
      // served by the static file handler.
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/ai-automation",
        destination: "https://www.liondigital.solutions",
        permanent: true,
      },
      {
        source: "/areas",
        destination: "/sectors",
        permanent: true,
      },

      // Legacy service URL from the earlier site structure (Search Console
      // "Not found (404)" report, 14 Dec 2026). The service it described, our
      // digital compliance records, is now part of the Compliance Management
      // service, so this is a like-for-like replacement rather than a catch-all.
      // Deliberately NOT redirected: the eleven /areas/<place> URLs in the same
      // report. No page replaces a place-specific page, and a redirect to /sectors
      // or the homepage would be an irrelevant destination that Google treats as
      // a soft 404. They stay 404 until a real coverage-area page exists.
      {
        source: "/services/digital-compliance",
        destination: "/services/compliance-support",
        permanent: true,
      },

      // ---------------------------------------------------------------------
      // /resources/fire-safety-checklist -> /downloads (Phase 5A, PR 8A).
      //
      // PERMANENT, and therefore one-way. 308 is cached indefinitely by
      // browsers, so this rule stays in this file even if other parts of PR 8A
      // are later changed: removing it would not undo the redirect for anyone
      // who has already followed it, it would only produce a 404 for them.
      //
      // ONE HOP. The destination is a real page that is itself never
      // redirected, and /resources has no page of its own, so there is no
      // chain to fall into.
      // ---------------------------------------------------------------------
      {
        source: "/resources/fire-safety-checklist",
        destination: "/downloads/fire-safety-checklist",
        permanent: true,
      },

      // ---------------------------------------------------------------------
      // Insights → Guides (Phase 5A, PR 3).
      //
      // PERMANENT. These rules stay in this file indefinitely, even if other
      // parts of PR 3 are later changed. `permanent: true` emits a 308, which
      // Google treats as equivalent to a 301 for signal consolidation — and
      // which browsers cache indefinitely, so removing a rule does not undo it
      // for anyone who has already followed it. The URL migration is
      // fix-forward only after merge.
      //
      // Enumerated per slug rather than expressed as `/insights/:slug*`. A
      // wildcard would permanently redirect every path under /insights,
      // including ones that should legitimately 404, and cannot be tested
      // exhaustively. Eight explicit rules are eight testable assertions.
      //
      // Declared here rather than in vercel.json so they are active in local
      // development and therefore verifiable before deploy, and so the map
      // grows where PR 10's redirect consolidation is heading.
      //
      // Note: /resources/fire-safety-checklist → /downloads/... used to be
      // recorded here as deliberately absent, because the Downloads vertical
      // did not exist and the rule would have redirected a working page to a
      // 404. Downloads shipped in PR 8A, so the rule now exists — above, with
      // the other non-Insights redirects.
      // ---------------------------------------------------------------------
      { source: "/insights", destination: "/guides", permanent: true },
      {
        source: "/insights/fire-risk-assessments-explained",
        destination: "/guides/fire-risk-assessments-explained",
        permanent: true,
      },
      {
        source: "/insights/pas-79-methodology-explained",
        destination: "/guides/pas-79-methodology-explained",
        permanent: true,
      },
      {
        source: "/insights/fire-door-inspections-explained",
        destination: "/guides/fire-door-inspections-explained",
        permanent: true,
      },
      {
        source: "/insights/fire-safety-responsibilities-responsible-person",
        destination: "/guides/fire-safety-responsibilities-responsible-person",
        permanent: true,
      },
      {
        source: "/insights/commercial-fire-safety-compliance",
        destination: "/guides/commercial-fire-safety-compliance",
        permanent: true,
      },
      {
        source: "/insights/block-management-fire-safety-guidance",
        destination: "/guides/block-management-fire-safety-guidance",
        permanent: true,
      },
      {
        source: "/insights/pas-9970-bsi-consultation-fire-safety-construction",
        destination: "/guides/pas-9970-bsi-consultation-fire-safety-construction",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
