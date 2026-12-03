# Architecture Decision Records (ADR)

An ADR is a short document that captures **one** important decision: the context, the options
we considered, what we chose, and the consequences we accept. ADRs are never edited to change
history — if we change our mind, we write a **new** ADR that _supersedes_ the old one.

## Why bother?

- Six months from now nobody remembers _why_ we picked Postgres. The ADR does.
- It forces you to compare at least two options, which is the heart of engineering judgement.
- In interviews and reports, ADRs are concrete evidence of design thinking.

## What deserves an ADR?

Write one when a decision is **hard to reverse**, **affects many parts** of the system, or
**someone will ask "why?" later**. Examples: database, framework, auth strategy, hosting,
monolith vs services, payment provider, multi-tenancy model.

Don't write one for: choosing a date-picker library, naming a variable, small refactors.

## Lifecycle

```
Proposed ──► Accepted ──► (Deprecated | Superseded by ADR-XXXX)
     └────► Rejected
```

## How to add one

1. Copy `template.md` to `NNNN-short-title-in-kebab-case.md` (next number, zero-padded).
2. Fill it in. Keep it to about one page.
3. Open a PR. Discussion happens in the PR; the final ADR records the outcome.
4. Add it to the index below.

## Index

| #                                                  | Title                                      | Status   | Date       |
| -------------------------------------------------- | ------------------------------------------ | -------- | ---------- |
| [0001](0001-record-architecture-decisions.md)      | Record architecture decisions              | Accepted | 2026-11-28 |
| [0002](0002-monorepo-with-turborepo.md)            | Use a monorepo with shared packages        | Proposed | 2026-11-28 |
| [0003](0003-nextjs-typescript-modular-monolith.md) | Next.js + TypeScript as a modular monolith | Proposed | 2026-11-28 |
| [0004](0004-postgresql-as-primary-database.md)     | PostgreSQL as the primary database         | Proposed | 2026-11-28 |
| [0005](0005-host-data-in-canada.md)                | Host personal data in a Canadian region    | Proposed | 2026-11-28 |

> **Your exercise:** review ADRs 0002–0005. If you agree, change their status to _Accepted_.
> If you disagree with any, write your counter-argument in the "Options" section first. Then
> write ADR-0006 yourself, for the ORM choice (Drizzle vs Prisma).
