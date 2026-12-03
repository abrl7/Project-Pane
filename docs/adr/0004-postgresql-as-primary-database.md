# ADR-0004: PostgreSQL as the primary database

- **Status:** Proposed
- **Date:** 2026-11-28
- **Deciders:** Project lead
- **Related:** ADR-0003, ADR-0005, `architecture/domain-model.md`

## Context

The core data is strongly relational: customers own properties; properties get quotes; accepted
quotes become jobs; jobs are assigned to crews and produce invoices and payments. Booking a time
slot and taking a payment must be **atomic** — we cannot double-book a crew or record a payment
without its invoice. The developer's background is MongoDB (MERN).

## Decision drivers

1. ACID transactions across several tables
2. Data integrity enforced by the database (foreign keys, unique and check constraints)
3. Good support for reporting/analytics queries later
4. Managed hosting available in Canada (ADR-0005)
5. Room for AI features (vector search for RAG)

## Options considered

### Option A — MongoDB

- Pros: familiar; flexible schema; multi-document transactions exist.
- Cons: relationships handled in app code; weaker constraints; joins (`$lookup`) are awkward;
  integrity bugs show up later instead of being rejected at write time.

### Option B — MySQL

- Pros: relational, mature, widely hosted.
- Cons: fewer advanced features than Postgres (e.g. range types, exclusion constraints,
  pgvector ecosystem).

### Option C — PostgreSQL

- Pros: full ACID; rich constraints, including **exclusion constraints** that can stop
  overlapping crew bookings at the database level; JSONB for flexible fields; `pgvector` for
  RAG embeddings; available on every major cloud.
- Cons: new to the developer (a learning goal, not just a cost); schema migrations need care.

## Decision

We will use **Option C**, accessed through a type-safe ORM/query builder (choice to be recorded
in ADR-0006).

## Consequences

- **Positive:** integrity rules live in one place; one database can serve app data and vectors.
- **Negative:** schema changes require migrations; learning curve for SQL and indexing.
- **Follow-ups:** ADR-0006 (Drizzle vs Prisma); learn `EXPLAIN ANALYZE`; plan the migration
  workflow in CI.
