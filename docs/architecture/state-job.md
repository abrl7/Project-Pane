# UML State Machine — Job Lifecycle

```mermaid
stateDiagram-v2
    [*] --> PendingSchedule : quote accepted
    PendingSchedule --> Scheduled : admin assigns crew + time slot
    Scheduled --> Scheduled : rescheduled (>24h notice)
    Scheduled --> Cancelled : customer cancels (>24h notice)
    Scheduled --> Cancelled : admin cancels
    Scheduled --> WeatherHold : rain / high wind / below -10°C
    WeatherHold --> Scheduled : new slot assigned
    Scheduled --> InProgress : crew checks in on site
    InProgress --> Completed : crew uploads after-photos + checks out
    InProgress --> Incomplete : access blocked / safety issue
    Incomplete --> Scheduled : return visit booked
    Completed --> Invoiced : invoice issued
    Invoiced --> Paid : payment succeeded (Stripe webhook)
    Invoiced --> Overdue : due date passed
    Overdue --> Paid : payment succeeded
    Paid --> Refunded : admin issues refund
    Paid --> [*]
    Refunded --> [*]
    Cancelled --> [*]

    note right of WeatherHold
        Exterior window work depends on
        weather. Ontario winters make this
        a real, frequent state.
    end note
```

## How to read it

- Rounded boxes are **states**; arrows are **transitions**, labelled with the event or condition
  that triggers them. `[*]` is start/end.
- If there's no arrow between two states, that transition is **illegal**.

## Design notes

- **Encode this in code, not in scattered `if` statements.** One function
  `transition(job, event, actor)` checks the current state, the event, and whether the actor is
  allowed to trigger it, then writes the new state **and an audit log entry** in one transaction.
  Every other part of the system calls this function.
- **Authorization is per-transition.** Crews may trigger `check in` / `check out`; customers may
  `cancel` only with >24h notice; only admins may `refund`.
- **Payment status comes from Stripe webhooks**, never from the browser. A user returning to a
  "success" page proves nothing — the signed webhook does.
- **Concurrency:** two admins rescheduling at once, or a webhook arriving twice. Use an optimistic
  lock (`version` column) or `SELECT … FOR UPDATE` inside the transition.
- Great test target: write a table-driven test covering every legal and illegal transition.
