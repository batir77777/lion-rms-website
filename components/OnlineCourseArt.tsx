/*
 * One drawing for each online course, made for this site. They are our own
 * drawings, not photographs, so they need no licence and show no real place.
 * They are decoration: the course name is always written next to them.
 */
const ART: Record<string, { from: string; to: string; art: React.ReactNode }> = {
  "fire-marshal-training": {
    from: "#fee2e2", to: "#fca5a5",
    art: (
      <>
        <ellipse cx="160" cy="184" rx="74" ry="8" fill="#7f1d1d" opacity=".18" />
        <path d="M150 48c-34 0-48 14-48 44v18" fill="none" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
        <path d="M94 108h16l6 30H88z" fill="#1e293b" />
        <rect x="130" y="62" width="62" height="120" rx="20" fill="#dc2626" />
        <rect x="138" y="72" width="9" height="98" rx="4.5" fill="#fff" opacity=".35" />
        <rect x="130" y="100" width="62" height="42" fill="#fff" />
        <path d="M161 105c3 8 12 11 12 21a12 12 0 0 1-24 0c0-6 4-8 5-13 3 2 4 4 4 6 3-4 4-8 3-14z" fill="#f97316" />
        <rect x="150" y="44" width="22" height="20" rx="4" fill="#1e293b" />
        <path d="M146 44l50-14M150 48h50" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
        <circle cx="161" cy="54" r="5" fill="#facc15" />
      </>
    ),
  },
  "fire-safety-training": {
    from: "#d1fae5", to: "#6ee7b7",
    art: (
      <>
        <path d="M160 18v14M96 18v14M224 18v14" stroke="#1e293b" strokeWidth="4" />
        <rect x="58" y="32" width="204" height="100" rx="10" fill="#047857" />
        <rect x="65" y="39" width="190" height="86" rx="6" fill="none" stroke="#fff" strokeWidth="3" />
        <rect x="190" y="52" width="44" height="66" fill="#fff" />
        <circle cx="137" cy="58" r="8" fill="#fff" />
        <path d="M133 70l-10 22 16 8-4 18M123 92l-10 10-16 1M133 72l-17 4-6 13M135 74l10 10 13-2" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M164 97h15m-6-7l7 7-7 7" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M118 184l14-34h56l14 34z" fill="#fff" opacity=".6" />
      </>
    ),
  },
  "health-and-safety-training": {
    from: "#fef3c7", to: "#fcd34d",
    art: (
      <>
        <ellipse cx="160" cy="180" rx="100" ry="10" fill="#38bdf8" opacity=".55" />
        <path d="M176 36l40 142h-18L160 44z" fill="#a16207" />
        <path d="M146 28h30l34 150h-100z" fill="#facc15" stroke="#1e293b" strokeWidth="5" strokeLinejoin="round" />
        <rect x="152" y="36" width="18" height="7" rx="3.5" fill="#1e293b" />
        <path d="M160 66l36 64h-72z" fill="#fff" stroke="#1e293b" strokeWidth="6" strokeLinejoin="round" />
        <path d="M160 88v20" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
        <circle cx="160" cy="120" r="4" fill="#1e293b" />
        <path d="M134 148h52M130 162h60" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
      </>
    ),
  },
  "legionella-awareness-training": {
    from: "#dbeafe", to: "#93c5fd",
    art: (
      <>
        <path d="M70 156h180c0 20-18 32-44 32h-92c-26 0-44-12-44-32z" fill="#fff" />
        <rect x="62" y="148" width="196" height="12" rx="6" fill="#e2e8f0" />
        <path d="M112 148V74c0-24 16-36 38-36s38 12 38 34v12" fill="none" stroke="#64748b" strokeWidth="20" />
        <path d="M107 146V74c0-22 14-34 34-37" fill="none" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
        <rect x="174" y="80" width="28" height="10" rx="3" fill="#334155" />
        <path d="M94 104H78" stroke="#64748b" strokeWidth="10" strokeLinecap="round" />
        <circle cx="74" cy="104" r="9" fill="#2563eb" />
        <path d="M188 98c6 10 11 15 11 23a11 11 0 0 1-22 0c0-8 5-13 11-23z" fill="#2563eb" />
        <g stroke="#1e293b" strokeWidth="4">
          <rect x="226" y="42" width="16" height="70" rx="8" fill="#fff" />
          <circle cx="234" cy="120" r="14" fill="#dc2626" />
        </g>
        <path d="M234 70v44" stroke="#dc2626" strokeWidth="7" />
      </>
    ),
  },
};

export default function OnlineCourseArt({ slug }: { slug: string }) {
  const a = ART[slug];
  if (!a) return null;
  return (
    <svg viewBox="0 0 320 200" className="block h-auto w-full" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`art-${slug}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a.from} />
          <stop offset="1" stopColor={a.to} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#art-${slug})`} />
      {a.art}
    </svg>
  );
}
