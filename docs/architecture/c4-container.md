# C4 Level 2 — Containers

A _container_ in C4 is anything that runs or stores data separately: a web app, a database,
a background worker. (Not the same thing as a Docker container, though it often maps to one.)

```mermaid
flowchart TB
    user["<b>Users</b><br/>Visitors, customers, admins, crews<br/>[Web browser / phone]"]

    subgraph pane["Project Pane Platform"]
        web["<b>Web App</b><br/>[Next.js + TypeScript]<br/>Pages, server actions, route handlers.<br/>Modules: quotes, bookings, billing,<br/>users, crews, cities"]
        db[("<b>Primary Database</b><br/>[PostgreSQL]<br/>Customers, properties, quotes,<br/>jobs, invoices, audit log")]
        files[("<b>File Storage</b><br/>[S3-compatible]<br/>Before/after job photos (Phase 3)")]
        worker["<b>Background Worker</b><br/>[Node.js + job queue]<br/>Emails, SMS reminders,<br/>webhook processing (Phase 3)"]
        cache[("<b>Cache / Queue</b><br/>[Redis]<br/>Rate limiting, job queue (Phase 2-3)")]
        ai["<b>AI Service</b><br/>[Python + FastAPI]<br/>RAG chat assistant,<br/>price/duration model (Phase 4)"]
        cms["<b>Headless CMS</b><br/>[Sanity or Payload]<br/>City pages, blog, offers (Phase 2)"]
    end

    stripe["<b>Stripe</b><br/>[External]"]
    email["<b>Email / SMS</b><br/>[External]"]
    llm["<b>LLM API</b><br/>[External]"]

    user -- "HTTPS" --> web
    web -- "SQL over TLS" --> db
    web -- "Presigned upload URLs" --> files
    web -- "Enqueue jobs" --> cache
    web -- "Fetch content at build/request time" --> cms
    worker -- "Consume jobs" --> cache
    worker -- "Read/write" --> db
    worker -- "Send" --> email
    web -- "Create checkout sessions" --> stripe
    stripe -- "Webhooks (signed)" --> web
    web -- "Internal HTTPS + service token" --> ai
    ai -- "Embeddings (pgvector)" --> db
    ai -- "Prompts" --> llm

    classDef container fill:#438dd5,stroke:#2e6295,color:#fff
    classDef store fill:#438dd5,stroke:#2e6295,color:#fff
    classDef external fill:#999,stroke:#6b6b6b,color:#fff
    classDef person fill:#08427b,stroke:#052e56,color:#fff
    class web,worker,ai,cms container
    class db,files,cache store
    class stripe,email,llm external
    class user person
```

## How to read it

- Cylinders are data stores; rectangles run code.
- Labels in `[brackets]` are the technology.
- Phase tags show when a container is introduced. **Phase 1 is only the Web App + Database**
  (and maybe not even the database — the quote form can start by just sending an email).

## Design notes

- **Start with two boxes, not seven.** The diagram shows the target so we design toward it,
  but each box is added only when a real need appears. That's the "evolutionary architecture"
  lesson.
- **Why a background worker?** Sending email or processing a Stripe webhook inside a user's
  request makes the request slow and fragile. Queue it, return fast, retry on failure.
- **Webhooks come _in_ from Stripe.** They must be verified with Stripe's signature and handled
  **idempotently** — Stripe may deliver the same event more than once.
- **Photos never pass through the web server.** The browser uploads straight to storage with
  a short-lived presigned URL. Saves bandwidth, scales better.
- **AI service is separate** because it's Python (your ML stack) and has different scaling and
  failure behaviour. If it is down, the rest of the site must still work.
