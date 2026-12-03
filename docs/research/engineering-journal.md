# Engineering Journal

Newest entries at the top. Keep each entry short. Use tags so you can search later:
`#decision #bug #learning #security #perf #design #question #measurement`

---

## Entry template

```
### YYYY-MM-DD — <title>  #tags
**Context:** what I was doing
**What happened / what I learned:**
**Evidence:** numbers, error message, link to PR/commit
**Next:** follow-up or open question
```

---

### 2026-12-03 — Staying on ESLint 9 although it is deprecated #decision #security

**Context:** Adding Next.js's lint preset (`eslint-config-next` 16.4.6) to the monorepo.
**What happened / what I learned:** its plugins (`eslint-plugin-react` 7.37.5, `jsx-a11y` 6.10.2,
`import` 2.32.0 — the latest versions) declare peer support only up to ESLint 9, while ESLint 9
itself is now marked "no longer supported". `pnpm peers check` exposed the conflict; a plain
install had looked fine. Chose ESLint 9.39.5: it is a dev-only tool that reads only our own
code, so an unsupported version is a low risk compared with lint crashing on ESLint 10.
**Evidence:** `pnpm peers check`; commit 38449b8.
**Next:** move to ESLint 10 when those three plugins publish ESLint 10 support.

### 2026-11-28 — Project kickoff and documentation system #decision #design

**Context:** Started Project Pane, a window-cleaning platform for Ontario. Reviewed two competitor
sites (one commercial GTA company, one small cleaning company) for features and gaps.
**What I learned:** competitor sites rely on repeated quote CTAs and city landing pages; the
weaker one shows no trust signals (insurance, reviews). Set up docs-as-code: ADRs, C4 + UML
diagrams in Mermaid, SRS with requirement IDs, design-doc and report templates.
**Evidence:** `docs/` folder; ADRs 0001–0005.
**Next:** review and accept ADRs 0002–0005; write ADR-0006 (ORM); scaffold the monorepo.
