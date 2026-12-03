# C4 Level 1 — System Context

```mermaid
flowchart TB
    visitor["<b>Visitor</b><br/>[Person]<br/>Homeowner or business looking<br/>for window cleaning"]
    customer["<b>Customer</b><br/>[Person]<br/>Residential or commercial client<br/>with an account (Phase 3)"]
    pm["<b>Property Manager</b><br/>[Person]<br/>Manages buildings on<br/>maintenance contracts (Phase 4)"]
    admin["<b>Admin / Office Staff</b><br/>[Person]<br/>Handles leads, quotes,<br/>scheduling and billing"]
    crew["<b>Crew Member</b><br/>[Person]<br/>Performs jobs on site,<br/>uploads photos (Phase 3)"]

    pane["<b>Project Pane Platform</b><br/>[Software System]<br/>Marketing site, quotes, booking,<br/>payments, crew scheduling"]

    stripe["<b>Stripe</b><br/>[External System]<br/>Card payments, invoices,<br/>subscriptions"]
    email["<b>Email / SMS Provider</b><br/>[External System]<br/>Transactional email,<br/>SMS reminders"]
    maps["<b>Google Maps Platform</b><br/>[External System]<br/>Address autocomplete,<br/>geocoding, distances"]
    reviews["<b>Google Business Profile</b><br/>[External System]<br/>Customer reviews"]
    llm["<b>LLM API</b><br/>[External System]<br/>Chat assistant, RAG (Phase 4)"]

    visitor -- "Browses services, requests quotes" --> pane
    customer -- "Books, pays, manages jobs" --> pane
    pm -- "Manages contracts and buildings" --> pane
    admin -- "Manages leads, schedules, invoices" --> pane
    crew -- "Views schedule, updates job status" --> pane

    pane -- "Creates payments, receives webhooks" --> stripe
    pane -- "Sends notifications" --> email
    pane -- "Validates addresses" --> maps
    pane -- "Displays reviews" --> reviews
    pane -- "Answers questions using company docs" --> llm

    classDef person fill:#08427b,stroke:#052e56,color:#fff
    classDef system fill:#1168bd,stroke:#0b4884,color:#fff
    classDef external fill:#999,stroke:#6b6b6b,color:#fff
    class visitor,customer,pm,admin,crew person
    class pane system
    class stripe,email,maps,reviews,llm external
```

## How to read it

- **Dark blue** = people, **blue** = our system, **grey** = systems we don't own.
- Arrows show the main purpose of each interaction, not every API call.
- At this level our whole platform is **one box**. We'll open it in the container diagram.

## Design notes

- Every grey box is a **dependency risk**: if Stripe or the email provider is down, what
  happens? Each integration needs a timeout, retries and a fallback (e.g. queue the email).
- Every grey box is also a **data processor** that may receive personal data — list them in
  the privacy policy (ADR-0005).
- Five user types → at least five **roles** for authorization (see `use-cases.md`).
