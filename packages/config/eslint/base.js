// Shared ESLint flat config for every TypeScript package in the monorepo.
// Apps extend this and add framework rules (e.g. Next.js) on top.
import js from "@eslint/js";
import comments from "@eslint-community/eslint-plugin-eslint-comments/configs";
import prettier from "eslint-config-prettier";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  { ignores: ["**/node_modules/**", "**/.next/**", "**/dist/**", "**/.turbo/**"] },

  js.configs.recommended,
  tseslint.configs.recommended,
  comments.recommended,

  {
    linterOptions: {
      // A disable comment that no longer suppresses anything is dead code — fail on it.
      reportUnusedDisableDirectives: "error",
    },
    rules: {
      // CLAUDE.md: "no `any` without a comment explaining why".
      // `any` is an error; the escape hatch is an eslint-disable comment, and the rule
      // below forces that comment to carry a reason after `--`.
      "@typescript-eslint/no-explicit-any": "error",
      "@eslint-community/eslint-comments/require-description": "error",

      // Type-only imports are erased at build time; marking them keeps bundles honest.
      "@typescript-eslint/consistent-type-imports": "error",

      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      eqeqeq: ["error", "always"],
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },

  // Must be last: turns off stylistic rules that would fight Prettier.
  prettier,
);
