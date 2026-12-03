# Documentation System — Project Pane

> **Project Pane** is the working codename for the window-cleaning platform (Ontario, Canada).
> Replace it with the real company name once branding is decided.

This folder is the engineering memory of the project. Code tells you **what** the system does;
these documents tell you **why** it is built that way, **how** the parts fit together, and
**what we learned**. A good engineer is judged as much by this as by the code.

---

## 1. The core idea: docs-as-code

All documentation lives **in the same Git repository as the code**, written in Markdown, with
diagrams written as text (Mermaid). That gives us:

| Benefit                   | Why it matters                                                                 |
| ------------------------- | ------------------------------------------------------------------------------ |
| Versioned with the code   | You can see what the architecture looked like at any commit.                   |
| Reviewed in pull requests | A PR that changes the booking flow should also update the booking diagram.     |
| Diagrams are diffable     | Mermaid is text, so changes show up line-by-line in Git. No lost `.png` files. |
| Renders on GitHub         | GitHub renders Markdown and Mermaid automatically.                             |

**Rule of thumb:** if a PR changes behaviour that a doc describes, the PR updates the doc.
Put "Docs updated?" in the PR template checklist.

### Tools

- **VS Code** + extension _Markdown Preview Mermaid Support_ — live preview of diagrams.
- **Mermaid Live Editor** (mermaid.live) — quick sketching.
- `npx @mermaid-js/mermaid-cli -i file.mmd -o file.svg` — export diagrams for reports/papers.

---

## 2. Folder layout

```
docs/
├── README.md                ← you are here (how the system works)
├── adr/                     ← Architecture Decision Records (WHY we chose things)
│   ├── README.md            ← index of all decisions
│   ├── template.md
│   └── 0001-…md, 0002-…md
├── requirements/
│   └── srs.md               ← Software Requirements Specification (WHAT we must build)
├── architecture/            ← diagrams (HOW it fits together)
│   ├── README.md            ← which diagram answers which question
│   ├── c4-context.md        ← big picture: users + external systems
│   ├── c4-container.md      ← apps, databases, services
│   ├── deployment.md        ← where things run (Phase 1 and AWS target)
│   ├── use-cases.md         ← UML use case: who can do what
│   ├── domain-model.md      ← UML class diagram: core entities
│   ├── sequence-quote-request.md  ← UML sequence: one flow step by step
│   ├── state-job.md         ← UML state machine: lifecycle of a job
│   └── activity-booking.md  ← UML activity: business process
├── design/                  ← design docs / RFCs for individual features
│   └── template.md
└── research/                ← journal + reports + papers (portfolio material)
    ├── README.md
    ├── engineering-journal.md
    └── report-template.md
```

---

## 3. Which document do I write, and when?

| Situation                                                                                         | Write                                 | Size        |
| ------------------------------------------------------------------------------------------------- | ------------------------------------- | ----------- |
| We made a choice that is hard or costly to reverse (database, auth approach, hosting)             | **ADR**                               | 1 page      |
| We're about to build a non-trivial feature (booking, payments, auth)                              | **Design doc / RFC**                  | 2–5 pages   |
| A new requirement or rule appears ("crews can't work above 3 storeys without rope certification") | Update **SRS**                        | a few lines |
| The structure of the system changed                                                               | Update the relevant **diagram**       | —           |
| You learned something, hit a bug, measured something                                              | **Engineering journal** entry         | 5–15 lines  |
| A phase is finished, or you have results worth sharing                                            | **Technical report** (later, a paper) | 5–15 pages  |

The flow over a feature's life:

```
Requirement (SRS) → Design doc (RFC) → ADR(s) for big choices → Code + diagrams → Journal notes → Report
```

---

## 4. C4 vs UML — what's the difference?

Both are diagramming conventions. Use them at different zoom levels.

- **C4 model** (Context → Container → Component → Code) is for **architecture**: what boxes exist
  and how they talk. It is the modern industry standard for system overviews.
- **UML** is for **detail and behaviour**. Of its 14 diagram types, five cover ~90% of real use:

| UML diagram   | Answers                                                               | Our file                    |
| ------------- | --------------------------------------------------------------------- | --------------------------- |
| Use case      | Who uses the system and for what?                                     | `use-cases.md`              |
| Class         | What are the entities and how are they related?                       | `domain-model.md`           |
| Sequence      | In what order do components talk during one flow?                     | `sequence-quote-request.md` |
| State machine | What states can an object be in, and what moves it between them?      | `state-job.md`              |
| Activity      | What is the business process, including decisions and parallel steps? | `activity-booking.md`       |

Interview tip: being able to draw a context diagram, a domain model and one sequence diagram
on a whiteboard for any system you built is exactly what system-design interviews test.

---

## 5. Making this reusable across projects

Everything in `docs/` except the project-specific content is a template. For the next project:

1. Copy `docs/` into the new repo.
2. Keep `README.md`, `adr/template.md`, `adr/0001-record-architecture-decisions.md`,
   `design/template.md`, `research/*template*`.
3. Delete or rewrite the rest.

Later, we can turn this into a `create-project` starter in the monorepo (see ADR-0002) so every
new project begins with docs, CI, lint and auth already wired.

---

## 6. Writing style

- Write for a smart reader who joins the project in six months — including future you.
- Lead with the conclusion, then the reasoning.
- Prefer tables and diagrams over long paragraphs.
- Date things. Decisions without dates can't be judged fairly.
- Never put secrets, real customer data or API keys in docs.
