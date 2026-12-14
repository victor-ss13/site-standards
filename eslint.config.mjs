import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // There is no app/ at the root, so this rule has no routes to check here. In a site it
  // does fire on the 404 snippet, which is why that file keeps its disable comment.
  { rules: { "@next/next/no-html-link-for-pages": "off" } },
  {
    files: ["snippets/app/global-not-found.tsx"],
    linterOptions: { reportUnusedDisableDirectives: "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
