## What & why

<!-- One or two sentences. What problem does this solve? -->

**Requirements:** <!-- e.g. FR-WEB-03, NFR-SEC-03 — or "n/a (tooling)" -->

## How to test

<!-- Steps a reviewer can follow. Screenshots for UI changes. -->

## Checklist

- [ ] One concern per PR; commits follow Conventional Commits
- [ ] CI is green (format, lint, typecheck, build)
- [ ] Tests added/updated (once Vitest/Playwright exist)
- [ ] **Docs updated?** (SRS, diagrams, design doc, journal) — or not needed
- [ ] **Needs ADR?** (hard-to-reverse or cross-module decision) — added, or not needed
- [ ] **Security considered:** input validated server-side, authz checked, no secrets or
      real personal data in code, logs, tests or docs
- [ ] Accessible: keyboard-usable, labelled, sufficient contrast (WCAG 2.1 AA)
