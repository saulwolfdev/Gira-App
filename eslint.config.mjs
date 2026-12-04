import { defineConfig, globalIgnores } from "eslint/config";
import next from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

export default defineConfig([
  ...next,
  ...typescript,
  globalIgnores([
    ".next/**",
    "out/**",
    "preview/**",
    "ecosystem/**",
    "public/studio/**",
    "public/design-system/**",
    "storybook-static/**",
    "public/design-lab/app.js",
    "app.js",
    "next-env.d.ts",
  ]),
]);
