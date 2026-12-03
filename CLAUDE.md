# CLAUDE.md — Project Pane

Claude Code reads this file automatically at the start of every session. It holds the context,
decisions and working style for this project. Keep it current; detailed reasoning lives in `docs/`.

## 1. What we're building

**Project Pane** (working codename — replace when branding is final) is a web platform for a
window-cleaning start-up in **Ontario, Canada**. It starts small and is designed to scale to
multiple major cities.

| Phase | Scope                                                                                                                 |
| ----- | --------------------------------------------------------------------------------------------------------------------- |
| 1     | Marketing site: services, city landing pages (local SEO), trust signals (insurance, WSIB, safety), quote request form |
| 2     | Instant estimate calculator, leads stored in DB, admin dashboard, per-city pricing                                    |
| 3     | Accounts (auth), online booking, Stripe payments, crew scheduling, job photos                                         |
| 4     | Multi-city ops, property-manager contracts, Python AI service (RAG assistant, duration model), migration to AWS       |

**Current phase: 0 → 1** — scaffold the monorepo, then build the Phase 1 marketing site.
Business name, logo and colours are not decided yet: use neutral placeholders and keep all
brand values in one config/theme file.

Requirements with IDs (FR-_, NFR-_, BR-*) are in `docs/requirements/srs.md`. Reference IDs in
commits, PRs and tests.

## 2. The developer and how to work with them (IMPORTANT)

The developer is a **learner aiming for intermediate/strong engineer level** and building a
portfolio. Background: MERN, Next.js, Python, data science; currently studying ML, then deep
learning, agentic AI/RAG and AWS. This is the first of several projects.

Teaching mode — always:

- **Explain the why** before/while writing code: trade-offs, alternatives, what breaks at scale.
- **Prefer letting them write code.** For each feature, propose the design and steps, offer to
  let them implement, then review. Write it yourself when asked or for boilerplate/config.
- Skip beginner explanations of React/JS/Node basics. Go deep on: system design, security,
  authentication, authorization, payments, databases/SQL, testing, CI/CD, cloud.
- Point out security issues explicitly (OWASP category) whenever they appear.
- End significant work with: what was learned, and a small exercise or question.
- Keep changes small and reviewable; one concern per commit/PR.

Per-feature loop: **Problem → Design (doc + diagram) → Build → Break it (attack/edge cases) →
Test & ship → ADR/journal entry.**

## 3. Tech stack (see ADRs)

- **Monorepo:** pnpm workspaces + Turborepo (ADR-0002)
- **App:** Next.js (App Router) + TypeScript (strict), modular monolith (ADR-0003)
- **Styling:** Tailwind CSS; shared components in `packages/ui`
- **DB:** PostgreSQL (ADR-0004), Canadian region (ADR-0005). ORM: **undecided — ADR-0006
  (Drizzle vs Prisma) is the developer's exercise; don't pick for them, help them decide.**
- **Validation:** Zod — one schema shared by client and server
- **Later:** Auth (own implementation first for learning, then compare Auth.js/Better Auth),
  Stripe, Redis + job queue, headless CMS, FastAPI AI service, AWS via Terraform/CDK
- **Hosting Phase 1–2:** Vercel + managed Postgres in Canada; GitHub Actions CI

Target layout:

```
apps/web            Next.js app (modules: quotes, bookings, billing, users, crews, cities)
apps/ai             FastAPI service (Phase 4)
packages/ui         design system
packages/db         schema, migrations, query helpers
packages/auth       authn/authz
packages/payments   Stripe
packages/email      templates + sending
packages/config     tsconfig, eslint, prettier presets
docs/               ADRs, diagrams, SRS, design docs, research
```

## 4. Architecture rules

- Business logic lives in modules under `apps/web/src/modules/<name>/`; each exposes a public
  `index.ts`. **No importing another module's internals.** UI/routes call module APIs, never the
  DB directly.
- Money = **integer cents** + currency. Ontario HST 13% stored separately (BR-01).
- Prices use `PriceRule` with `validFrom`; never recompute historical totals.
- Public IDs: human-readable refs (`Q-2026-0042`) or UUIDs — never sequential DB ids in URLs.
- Authorization = role **and** ownership checks, on the server, every time.
- Payment state changes only from **verified, idempotent Stripe webhooks**.
- Slow/unreliable work (email, SMS, webhooks) goes to a background queue (from Phase 2–3).
- Adding a city must be configuration, not code (NFR-SCALE-01).

## 5. Security & privacy baseline

- Never commit secrets; `.env*` in `.gitignore`; provide `.env.example`.
- Validate all input server-side (Zod); encode output; no `dangerouslySetInnerHTML` with user data.
- Rate-limit + bot-protect public forms (NFR-SEC-03).
- argon2id for passwords; secure, httpOnly, SameSite cookies.
- Security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy).
- Personal data stays in a Canadian region; no real customer data in logs, tests or docs.
- Marketing email/SMS only with recorded consent (CASL). Accessibility target WCAG 2.1 AA (AODA).

## 6. Conventions

- TypeScript `strict`; ESLint + Prettier; no `any` without a comment explaining why.
- Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`), reference
  requirement IDs, e.g. `feat(quotes): add quote request form (FR-WEB-03)`.
- Branch per feature; PR checklist includes "Docs updated?" and "Needs ADR?".
- Tests: Vitest (unit), Playwright (e2e) — added as features land.

## 7. Documentation workflow (docs-as-code)

Read `docs/README.md` first. When working:

- Hard-to-reverse decision → new ADR in `docs/adr/` (copy `template.md`, next number, update index).
- Non-trivial feature → design doc in `docs/design/` before coding.
- Structure changed → update the Mermaid diagram in `docs/architecture/`.
- Learned/measured something → entry in `docs/research/engineering-journal.md`.
- Phase finished → technical report from `docs/research/report-template.md`.

## 8. Status / next steps

- [x] Competitor review; documentation kit; ADRs 0001–0005 drafted (0002–0005 **Proposed**)
- [ ] Developer reviews ADRs 0002–0005 → Accepted (or counter-argues)
- [ ] Developer writes ADR-0006 (Drizzle vs Prisma); Claude reviews
- [ ] Scaffold monorepo: pnpm + Turborepo, `apps/web` (Next.js, TS strict, Tailwind),
      `packages/config`, `packages/ui`, ESLint/Prettier, `.env.example`, GitHub Actions CI
      (lint, typecheck, build), PR template
- [ ] Phase 1 pages: home, services, city pages (data-driven), about/safety, contact/quote
- [ ] Quote form (FR-WEB-03/04): Zod validation, server action, email notification, rate limit
- [ ] Domain model → physical schema in `packages/db` (after ADR-0006)

Legal/compliance items (PIPEDA, CASL, AODA, O. Reg. 859, WSIB) are working assumptions — not
legal advice; to be confirmed before launch.
