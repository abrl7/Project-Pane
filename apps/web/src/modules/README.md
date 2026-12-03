# Modules (ADR-0003)

Business logic lives here, one folder per business capability:
`quotes`, `bookings`, `billing`, `users`, `crews`, `cities`.

```
modules/quotes/
  index.ts        ← the ONLY file other code may import (public API)
  schema.ts       ← internal (e.g. Zod schemas)
  service.ts      ← internal (business rules)
```

Rules:

1. Pages, layouts, route handlers and server actions call a module's `index.ts` — never its
   internal files, and never the database directly.
2. Modules don't import each other's internals either.
3. Rule 1 is enforced by ESLint (`no-restricted-imports` in `apps/web/eslint.config.js`).

Modules are added as features land — the first one will be `quotes` (FR-WEB-03).
