# UML Use Case Diagram

```mermaid
flowchart LR
    visitor(["👤 Visitor"])
    customer(["👤 Customer"])
    pm(["👤 Property Manager"])
    crew(["👤 Crew Member"])
    admin(["👤 Admin"])
    stripe(["⚙ Stripe"])

    subgraph sys["Project Pane Platform"]
        uc1(["Browse services & city pages"])
        uc2(["Get instant estimate"])
        uc3(["Request a quote"])
        uc4(["Register / sign in"])
        uc5(["Accept quote & book a slot"])
        uc6(["Pay invoice"])
        uc7(["Reschedule / cancel job"])
        uc8(["Leave a review"])
        uc9(["Manage buildings & contracts"])
        uc10(["View assigned jobs"])
        uc11(["Update job status & upload photos"])
        uc12(["Manage leads & send quotes"])
        uc13(["Schedule crews"])
        uc14(["Manage pricing per city"])
        uc15(["Issue refund"])
    end

    visitor --- uc1
    visitor --- uc2
    visitor --- uc3
    visitor --- uc4

    customer --- uc5
    customer --- uc6
    customer --- uc7
    customer --- uc8

    pm --- uc9
    pm --- uc6

    crew --- uc10
    crew --- uc11

    admin --- uc12
    admin --- uc13
    admin --- uc14
    admin --- uc15

    uc6 --- stripe
    uc15 --- stripe

    uc5 -. "«include»" .-> uc4
    uc9 -. "«include»" .-> uc4
    uc3 -. "«extend»" .-> uc2
```

## How to read it

- **Actors** (rounded, with 👤/⚙) are roles, not people. One person can hold several roles.
- **Use cases** (ovals inside the box) are goals an actor achieves with the system.
- `«include»`: the base use case **always** needs the included one (booking requires sign-in).
- `«extend»`: optional extra behaviour (after an instant estimate, a visitor _may_ request a
  formal quote).

## Design notes — from use cases to authorization

This diagram is the starting point for **role-based access control (RBAC)**:

| Role                  | Can                                                                | Must never                              |
| --------------------- | ------------------------------------------------------------------ | --------------------------------------- |
| `visitor` (anonymous) | read public pages, submit quote request (rate-limited)             | read any customer data                  |
| `customer`            | read/update **own** properties, quotes, jobs, invoices             | see other customers' data               |
| `property_manager`    | everything a customer can, for buildings in **their organisation** | see other organisations                 |
| `crew`                | read jobs **assigned to them**, update status, upload photos       | see prices, payments, other crews' jobs |
| `admin`               | all operations within their **city/company**                       | bypass the audit log                    |

Two lessons hidden here:

1. **Role checks aren't enough** — "customer can read jobs" must become "customer can read jobs
   _where job.customerId = me_". Missing that ownership check is the #1 real-world access bug
   (OWASP: Broken Access Control / IDOR).
2. **Crews shouldn't see prices.** Authorization is also about _fields_, not just records.
