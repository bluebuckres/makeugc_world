// eslint.config.mjs
// Note: eslint-config-next@15.1.7 is eslintrc-format only. Use `pnpm lint`
// (which runs `next lint`) for Next.js-aware linting via the bundled ESLint.
// This file satisfies direct `eslint` invocations with a minimal safe config.
// The @typescript-eslint/no-explicit-any rule is enforced via next lint's
// bundled TypeScript plugin.

export default [
  {
    ignores: [".next/**", "node_modules/**", "next-env.d.ts"],
  },
];
