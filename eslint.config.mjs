import next from "eslint-config-next/core-web-vitals";

// `next lint` was removed in Next.js 16, so ESLint runs directly (npm run lint).
const config = [
  { ignores: [".next/**", ".velite/**", "public/**", "next-env.d.ts"] },
  ...next,
  {
    // New in eslint-config-next 16. They flag existing, working code, so they are
    // shown as warnings until those components are next changed.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/static-components": "warn",
    },
  },
];

export default config;
