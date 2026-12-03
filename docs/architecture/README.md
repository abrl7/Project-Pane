# Architecture Diagrams

Read them in this order — each one zooms in further.

| #   | Diagram                                         | Notation          | Question it answers                                               |
| --- | ----------------------------------------------- | ----------------- | ----------------------------------------------------------------- |
| 1   | [System context](c4-context.md)                 | C4 level 1        | Who uses the system, and which outside systems does it depend on? |
| 2   | [Containers](c4-container.md)                   | C4 level 2        | Which apps, databases and services make up the system?            |
| 3   | [Deployment](deployment.md)                     | UML deployment    | Where does each container run (Phase 1 vs AWS target)?            |
| 4   | [Use cases](use-cases.md)                       | UML use case      | What can each type of user do?                                    |
| 5   | [Domain model](domain-model.md)                 | UML class         | What are the core business entities and their relationships?      |
| 6   | [Quote request flow](sequence-quote-request.md) | UML sequence      | What happens, step by step, when a visitor requests a quote?      |
| 7   | [Job lifecycle](state-job.md)                   | UML state machine | What states can a job be in, and what changes them?               |
| 8   | [Booking process](activity-booking.md)          | UML activity      | What's the end-to-end business process from enquiry to payment?   |

## Conventions

- Diagrams are written in **Mermaid** so they render on GitHub and diff cleanly in Git.
- Every diagram file has: the diagram, a **"How to read it"** section, and **"Design notes"**
  that explain the decisions shown.
- Mark anything that doesn't exist yet with its phase, e.g. `(Phase 3)`.
- Mermaid has no native UML use-case diagram; we draw it with a flowchart. For strict UML,
  PlantUML is the alternative (needs a renderer; GitHub won't show it natively).

## Phases referenced in the diagrams

| Phase | Scope                                                                   |
| ----- | ----------------------------------------------------------------------- |
| 1     | Marketing site, city pages, quote request form                          |
| 2     | Instant estimate calculator, leads in database, admin dashboard         |
| 3     | Accounts, online booking, Stripe payments, crew scheduling              |
| 4     | Multi-city operations, maintenance contracts, AI service, AWS migration |
