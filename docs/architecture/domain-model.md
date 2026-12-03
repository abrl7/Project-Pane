# UML Class Diagram — Domain Model

This is a **conceptual** model of the business, not the final database schema. It shows entities,
key attributes and relationships. The SQL schema will be derived from it.

```mermaid
classDiagram
    direction LR

    class City {
        +id: UUID
        +name: string
        +province: string
        +timezone: string
        +isActive: bool
    }

    class Organization {
        +id: UUID
        +name: string
        +type: OrgType
    }

    class User {
        +id: UUID
        +email: string
        +phone: string
        +name: string
        +passwordHash: string
        +emailVerifiedAt: datetime
    }

    class Membership {
        +role: Role
    }

    class Property {
        +id: UUID
        +address: Address
        +type: PropertyType
        +storeys: int
        +windowCount: int
        +accessNotes: encrypted string
    }

    class Service {
        +id: UUID
        +name: string
        +category: ServiceCategory
        +requiresRopeAccess: bool
    }

    class PriceRule {
        +basePrice: Money
        +pricePerWindow: Money
        +storeyMultiplier: decimal
        +validFrom: date
    }

    class QuoteRequest {
        +id: UUID
        +contactName: string
        +contactEmail: string
        +message: string
        +source: string
        +createdAt: datetime
    }

    class Quote {
        +id: UUID
        +status: QuoteStatus
        +total: Money
        +expiresAt: datetime
    }

    class QuoteLineItem {
        +description: string
        +quantity: int
        +unitPrice: Money
    }

    class Job {
        +id: UUID
        +status: JobStatus
        +scheduledStart: datetime
        +scheduledEnd: datetime
    }

    class Crew {
        +id: UUID
        +name: string
    }

    class JobPhoto {
        +storageKey: string
        +kind: BEFORE | AFTER
    }

    class Contract {
        +id: UUID
        +frequency: Frequency
        +startDate: date
        +endDate: date
    }

    class Invoice {
        +id: UUID
        +number: string
        +subtotal: Money
        +hst: Money
        +total: Money
        +status: InvoiceStatus
    }

    class Payment {
        +id: UUID
        +amount: Money
        +stripePaymentIntentId: string
        +status: PaymentStatus
    }

    class AuditLog {
        +actorId: UUID
        +action: string
        +entity: string
        +entityId: UUID
        +at: datetime
    }

    User "1" -- "*" Membership
    Organization "1" -- "*" Membership
    Organization "1" -- "*" Property : owns
    City "1" -- "*" Property : located in
    City "1" -- "*" PriceRule
    Service "1" -- "*" PriceRule
    City "1" -- "*" Crew : based in
    User "*" -- "*" Crew : crew members

    QuoteRequest "*" --> "0..1" Property : about
    QuoteRequest "1" --> "0..*" Quote : leads to
    Quote "1" *-- "1..*" QuoteLineItem : contains
    QuoteLineItem "*" --> "1" Service
    Quote "1" --> "0..1" Job : accepted as
    Contract "1" --> "*" Job : generates
    Organization "1" -- "*" Contract
    Property "1" -- "*" Job
    Crew "1" -- "*" Job : assigned
    Job "1" *-- "*" JobPhoto
    Job "1" --> "0..1" Invoice
    Invoice "1" --> "*" Payment
```

## How to read it

- `"1" -- "*"`: one-to-many. `*--` (filled diamond) is **composition**: line items and photos
  can't exist without their quote/job, so deleting the parent deletes them.
- `-->` shows the direction we usually navigate.
- `+field: type` — attributes. `Money` is a value type (integer cents + currency), never a float.

## Design notes

- **Organization + Membership instead of `user.role`.** A homeowner is an organisation of one;
  a property-management company has many users with different roles. This one decision makes
  B2C and B2B work with the same model, and it's the foundation for multi-tenancy later.
- **City is a first-class entity.** Pricing, crews, timezone and SEO pages all hang off it, so
  "expand to Ottawa" becomes data entry, not a code change.
- **PriceRule has `validFrom`.** Prices change; old quotes must keep the price they were given.
  Never recompute historical totals from current prices.
- **Money as integer cents.** `0.1 + 0.2 !== 0.3` in floating point. Ontario HST (13%) is
  calculated and stored on the invoice, with a clear rounding rule.
- **QuoteRequest is separate from Quote.** A request is raw, untrusted input from a public form;
  a quote is an approved business document. Keeping them apart limits what spam can touch.
- **`accessNotes` is encrypted** at the application level (ADR-0005).
- **AuditLog** records who did what — needed for refunds, disputes and security investigations.

## Exercise

Turn this into a physical schema (tables, primary/foreign keys, indexes, constraints) in
`packages/db`. Questions to answer in a design doc: which columns need indexes? How do you stop
two jobs overlapping for the same crew? (Hint: Postgres exclusion constraint on a time range.)
