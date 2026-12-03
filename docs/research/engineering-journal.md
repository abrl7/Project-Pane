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

### 2026-11-28 — Project kickoff and documentation system #decision #design

**Context:** Started Project Pane, a window-cleaning platform for Ontario. Reviewed two competitor
sites (one commercial GTA company, one small cleaning company) for features and gaps.
**What I learned:** competitor sites rely on repeated quote CTAs and city landing pages; the
weaker one shows no trust signals (insurance, reviews). Set up docs-as-code: ADRs, C4 + UML
diagrams in Mermaid, SRS with requirement IDs, design-doc and report templates.
**Evidence:** `docs/` folder; ADRs 0001–0005.
**Next:** review and accept ADRs 0002–0005; write ADR-0006 (ORM); scaffold the monorepo.
