# ADR-0003: Next.js + TypeScript as a modular monolith

- **Status:** Proposed
- **Date:** 2026-11-28
- **Deciders:** Project lead
- **Related:** ADR-0002, ADR-0004

## Context

Phase 1 is a marketing site where local SEO matters most ("window cleaning Mississauga").
Later phases add quotes, booking, payments, customer accounts, admin and crew tools. The lead
developer knows MERN and Next.js. We want to avoid a rewrite between phases, and we want to
avoid the cost of microservices before we need them.

## Decision drivers

1. Server-side rendering / static generation for SEO
2. One codebase from marketing site to full application
3. Type safety for a growing codebase
4. Low operational complexity for a small team
5. Ability to split out services later

## Options considered

### Option A — WordPress / site builder

- Pros: fastest marketing site.
- Cons: hard to grow into a custom booking/payment app; little learning value.

### Option B — Astro for the site + separate Express API

- Pros: excellent static performance.
- Cons: two stacks and two deployments early; Astro is weaker for app-like pages.

### Option C — Microservices (separate services for bookings, payments, users)

- Pros: independent scaling and deploys.
- Cons: network calls, distributed transactions, much more infrastructure — premature at our
  size.

### Option D — Next.js (App Router) + TypeScript, organised as a modular monolith

- Pros: SSR/SSG for SEO; server actions and route handlers for the backend; one deploy;
  modules with clear boundaries can be extracted later.
- Cons: module boundaries must be enforced by convention and lint rules, not by the network.

## Decision

We will use **Option D**. Inside `apps/web`, business logic lives in modules
(`quotes`, `bookings`, `billing`, `users`, `crews`, `cities`). Each module exposes a small public
API (`index.ts`); other modules may not import its internals. UI and route handlers call module
APIs, never the database directly.

## Consequences

- **Positive:** fast to build; simple deploys; the boundaries make a later split possible.
- **Negative:** one deploy unit — a bug can take down everything; scaling is all-or-nothing.
- **Follow-ups:** add an ESLint import-boundary rule; revisit when a module needs independent
  scaling (likely candidates: notifications, AI).
