import next from "@pane/config/eslint/next";
import { defineConfig } from "eslint/config";

export default defineConfig(next, {
  rules: {
    // ADR-0003 module boundaries: code outside a module may import only its public API
    // (`@/modules/quotes`), never its internals (`@/modules/quotes/db`).
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["@/modules/*/*"],
            message:
              "Import the module's public API (@/modules/<name>) instead of its internals (ADR-0003).",
          },
        ],
      },
    ],
  },
});
