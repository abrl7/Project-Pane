# UML Activity Diagram — Enquiry to Payment (Phase 3)

```mermaid
flowchart TD
    start((●)) --> a1[Visitor gets instant estimate]
    a1 --> d1{Simple residential job?<br/>≤ 3 storeys, standard windows}

    d1 -- yes --> a2[Show fixed price + available slots]
    a2 --> a3[Customer signs in / registers]
    a3 --> a4[Customer picks slot]

    d1 -- no --> b1[Submit quote request]
    b1 --> b2[Admin reviews; site visit if needed]
    b2 --> b3[Admin sends formal quote]
    b3 --> d2{Customer accepts<br/>before expiry?}
    d2 -- no --> stop1((◉ Lost lead))
    d2 -- yes --> a4

    a4 --> d3{Deposit required?<br/>commercial or > $500}
    d3 -- yes --> p1[Pay deposit via Stripe Checkout]
    p1 --> d4{Payment succeeded?}
    d4 -- no --> p1
    d4 -- yes --> j1
    d3 -- no --> j1[Job scheduled; crew assigned]

    j1 --> fork1[" ═══ fork ═══ "]
    fork1 --> n1[Send confirmation email]
    fork1 --> n2[Schedule 24h reminder SMS]
    fork1 --> n3[Add to crew schedule]
    n1 --> join1[" ═══ join ═══ "]
    n2 --> join1
    n3 --> join1

    join1 --> d5{Weather OK on the day?}
    d5 -- no --> r1[Move to weather hold; offer new slot] --> j1
    d5 -- yes --> w1[Crew performs job, uploads photos]
    w1 --> i1[Invoice issued with HST]
    i1 --> i2[Customer pays balance]
    i2 --> i3[Request review]
    i3 --> stop2((◉))

    classDef bar fill:#222,stroke:#000,color:#fff
    class fork1,join1 bar
```

## How to read it

- `●` start, `◉` end, diamonds are **decisions**, the dark _fork/join_ bars mark parallel work — steps between
  them run in parallel and all must finish before continuing.
- Unlike the state diagram (one object's lifecycle), an activity diagram shows a **process**
  that spans several actors and objects.

## Design notes

- **Two paths in:** self-serve booking for simple homes, human-in-the-loop quotes for complex or
  commercial work. This keeps the system simple where it can be and flexible where it must be.
- **The rules in the diamonds are business rules** ("≤ 3 storeys", "> $500 needs deposit").
  Keep them in configuration per city, not hard-coded, and record them in the SRS.
- Each box is a candidate for a module function, and each arrow that crosses actors is a
  candidate for an event (`job.scheduled`, `invoice.issued`).
