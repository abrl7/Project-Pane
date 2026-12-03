// ESLint preset for Next.js apps: our base rules + Next's recommended rules
// (Core Web Vitals, React, hooks, jsx-a11y accessibility).
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";
import { defineConfig, globalIgnores } from "eslint/config";
import base from "./base.js";

export default defineConfig(
  base,
  nextVitals,
  nextTs,
  globalIgnores(["next-env.d.ts"]),
  // Last again: Next's presets may re-enable stylistic rules that fight Prettier.
  prettier,
);
