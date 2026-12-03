# UML Sequence Diagram — Visitor Requests a Quote (Phase 2)

```mermaid
sequenceDiagram
    autonumber
    actor V as Visitor
    participant B as Browser<br/>(Quote form)
    participant SA as Server Action<br/>quotes.submitRequest
    participant RL as Rate Limiter<br/>(Redis)
    participant CAP as Bot Check<br/>(Turnstile)
    participant DB as PostgreSQL
    participant Q as Job Queue
    participant W as Worker
    participant E as Email Provider
    actor A as Admin

    V->>B: Fill in name, email, address, service, message
    B->>B: Client-side validation (Zod) for fast feedback
    B->>SA: POST form data + bot-check token
    SA->>RL: Check limit for IP (e.g. 5 per hour)
    alt limit exceeded
        RL-->>SA: blocked
        SA-->>B: 429 Too many requests
    else within limit
        RL-->>SA: ok
        SA->>CAP: Verify token
        CAP-->>SA: valid
        SA->>SA: Server-side validation (same Zod schema) + sanitise
        SA->>DB: INSERT quote_request
        DB-->>SA: id
        SA->>Q: enqueue "quote-request.created" {id}
        SA-->>B: 200 { reference: "Q-2026-0042" }
        B-->>V: "Thanks! We'll reply within 1 business day."
    end

    Note over Q,W: Asynchronous — the visitor is no longer waiting
    Q->>W: deliver job
    W->>DB: SELECT quote_request by id
    par notify customer
        W->>E: Confirmation email to visitor
    and notify office
        W->>E: New lead email to admin
    end
    E-->>A: "New quote request Q-2026-0042"
    alt email fails
        W->>Q: retry with exponential backoff (max 5)
    end
```

## How to read it

- Time flows **top to bottom**. Solid arrows are calls; dashed arrows are responses.
- `alt` = if/else, `par` = steps that happen in parallel, `Note` = commentary.
- `autonumber` gives each message a number you can refer to in reviews ("step 9 should be
  inside a transaction").

## Design notes — this one flow teaches six skills

1. **Validate twice.** Client validation is for UX; **server validation is for security**. Share
   one Zod schema so the rules can't drift apart.
2. **Rate limit before expensive work.** Public forms attract bots. Cheap checks (rate limit)
   come before costlier ones (bot verification, DB write).
3. **Never trust input.** The message field is shown later in the admin dashboard — escape it
   on output to prevent stored XSS.
4. **Return fast, work later.** The database insert is the only thing the visitor waits for.
   Email happens in the worker. If the email provider is slow or down, the visitor still gets
   a success response.
5. **Retries need idempotency.** If the worker crashes after sending the email but before
   marking the job done, it will run again. Store "confirmation sent at" and check it first.
6. **Human-friendly reference numbers** (`Q-2026-0042`) for customers; UUIDs internally.
   Don't expose sequential database IDs in URLs — they leak business volume and invite
   enumeration attacks.

> **Phase 1 simplification:** no Redis, queue or worker yet — the server action validates,
> stores (or just emails) and returns. The diagram shows where we're heading.
