# ADR-0002: Use a monorepo with shared packages

- **Status:** Proposed
- **Date:** 2026-11-28
- **Deciders:** Project lead
- **Related:** ADR-0003

## Context

The window-cleaning site is the first of several projects. Every project will need the same
building blocks: UI components, authentication, database access, payments, email, lint/TS
config. Rebuilding these each time wastes effort and spreads security fixes across many repos.
We also expect to add a Python AI service and possibly a mobile crew app later.

## Decision drivers

1. Reuse code across apps and future projects
2. One place to fix security issues (e.g. in auth)
3. Simple enough for a solo developer
4. Fast CI builds as the code grows

## Options considered

### Option A — Separate repository per app, copy-paste shared code

- Pros: simplest to start; independent deploys.
- Cons: duplicated code drifts apart; a bug fix must be repeated everywhere.

### Option B — Separate repos + shared code published as private npm packages

- Pros: clean versioning.
- Cons: publish/version overhead for every change; slow feedback loop for one developer.

### Option C — Monorepo (pnpm workspaces + Turborepo)

- Pros: shared packages used directly; one PR can change a package and its users; Turborepo
  caches builds so only changed parts rebuild; industry-standard for this scale.
- Cons: more initial setup; CI must be configured to build only what changed.

## Decision

We will use **Option C**. Proposed layout:

```
apps/
  web/          Next.js site + app (this project)
  ai/           FastAPI service (later)
packages/
  ui/           design system components
  db/           schema, migrations, query helpers
  auth/         authentication & authorization
  payments/     Stripe integration
  email/        email templates + sending
  config/       shared tsconfig, eslint, prettier
```

## Consequences

- **Positive:** new projects can start from the same packages; security fixes land once.
- **Negative:** learning curve for workspaces and Turborepo pipelines.
- **Follow-ups:** a project-starter template (later); revisit if a package needs an independent
  release cycle (then publish it).
