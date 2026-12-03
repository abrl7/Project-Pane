# ADR-0001: Record architecture decisions

- **Status:** Accepted
- **Date:** 2026-11-28
- **Deciders:** Project lead
- **Related:** `docs/README.md`

## Context

Project Pane starts as a small marketing website for a window-cleaning start-up in Ontario but
is expected to grow into a multi-city platform with booking, payments, staff scheduling and AI
features. It is also a learning and portfolio project, and several more projects will follow.
Without a record of decisions, the reasoning behind the architecture will be lost, and it will
be hard to explain or defend the design in reports, research papers and interviews.

## Decision drivers

- Preserve the reasoning behind important technical choices
- Low overhead: decisions must be quick to record
- Reusable across future projects
- Reviewable alongside code

## Options considered

### Option A — No formal records (rely on memory, chat, commit messages)

- Pros: zero effort.
- Cons: reasoning is lost; impossible to audit later; no portfolio evidence.

### Option B — Wiki / Notion pages

- Pros: easy to edit, nice formatting.
- Cons: drifts away from the code; not versioned with commits; not reviewed in PRs.

### Option C — Markdown ADRs in the repository (Michael Nygard format, extended with options)

- Pros: versioned with code; reviewed in PRs; lightweight; widely recognised industry practice.
- Cons: requires discipline to keep writing them.

## Decision

We will use **Option C**: numbered Markdown ADRs in `docs/adr/`, using `template.md`. An ADR is
written for any decision that is hard to reverse or affects multiple modules.

## Consequences

- **Positive:** a clear history of design reasoning; ready-made material for reports.
- **Negative:** small ongoing writing effort.
- **Follow-ups:** add a "Needs ADR?" checkbox to the pull-request template.
