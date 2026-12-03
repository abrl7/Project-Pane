# Software Requirements Specification (SRS) — Project Pane

- **Version:** 0.1 (draft)
- **Date:** 2026-11-28
- **Status:** Living document — update whenever requirements change

## 1. Purpose and scope

Project Pane is a web platform for a window-cleaning start-up in Ontario, Canada. It starts as a
lead-generating marketing site and grows into a multi-city operations platform: quoting,
booking, payments, crew scheduling and AI-assisted customer support.

## 2. Stakeholders and users

| Stakeholder                            | Interest                                                         |
| -------------------------------------- | ---------------------------------------------------------------- |
| Business owner                         | More leads, efficient operations, expansion to new cities        |
| Residential customers                  | Quick price, easy booking, trust that crews are safe and insured |
| Commercial clients / property managers | Reliable recurring service, invoices, compliance proof           |
| Office staff (admin)                   | One place to manage leads, schedule and billing                  |
| Crew members                           | Clear daily schedule, simple job updates from a phone            |

## 3. Requirement IDs

Every requirement gets a stable ID so code, tests, PRs and reports can reference it:
`FR-<AREA>-NN` for functional, `NFR-<AREA>-NN` for non-functional.
Priority uses **MoSCoW**: Must / Should / Could / Won't (this phase).

## 4. Functional requirements

### Phase 1 — Marketing site

| ID        | Requirement                                                                                                 | Priority |
| --------- | ----------------------------------------------------------------------------------------------------------- | -------- |
| FR-WEB-01 | The site shows a page for each service (residential, commercial, high-rise, eavestrough, pressure washing). | Must     |
| FR-WEB-02 | The site has a landing page per served city, generated from city data.                                      | Must     |
| FR-WEB-03 | A visitor can submit a quote request with name, email, phone, address, service and message.                 | Must     |
| FR-WEB-04 | The business is notified by email of every quote request within 1 minute.                                   | Must     |
| FR-WEB-05 | The site shows insurance, WSIB and safety-compliance information.                                           | Must     |
| FR-WEB-06 | The site displays recent Google reviews.                                                                    | Should   |
| FR-WEB-07 | The site shows before/after photos in a gallery.                                                            | Should   |

### Phase 2 — Leads and estimates

| ID        | Requirement                                                                                     | Priority |
| --------- | ----------------------------------------------------------------------------------------------- | -------- |
| FR-QUO-01 | A visitor can get an instant price range from property type, storeys, window count and service. | Must     |
| FR-QUO-02 | Quote requests are stored and shown in an admin dashboard with status.                          | Must     |
| FR-QUO-03 | Prices are configurable per city and service without code changes.                              | Must     |
| FR-QUO-04 | An admin can create and email a formal quote with line items and HST.                           | Should   |

### Phase 3 — Accounts, booking, payments

| ID         | Requirement                                                                    | Priority |
| ---------- | ------------------------------------------------------------------------------ | -------- |
| FR-AUTH-01 | Users can register and sign in with email + password, with email verification. | Must     |
| FR-AUTH-02 | Users can reset their password via a single-use, time-limited link.            | Must     |
| FR-AUTH-03 | Access is controlled by role and ownership (see `architecture/use-cases.md`).  | Must     |
| FR-BOOK-01 | A customer can accept a quote and choose an available time slot.               | Must     |
| FR-BOOK-02 | A crew can never be booked for two overlapping jobs.                           | Must     |
| FR-BOOK-03 | Customers can reschedule or cancel with at least 24h notice.                   | Should   |
| FR-PAY-01  | Customers can pay deposits and invoices by card through Stripe.                | Must     |
| FR-PAY-02  | Payment status is updated only from verified Stripe webhooks.                  | Must     |
| FR-CREW-01 | Crew members see their daily jobs and can check in/out and upload photos.      | Should   |

### Phase 4 — Scale and AI

| ID        | Requirement                                                                                  | Priority |
| --------- | -------------------------------------------------------------------------------------------- | -------- |
| FR-ORG-01 | Property managers manage multiple buildings and recurring contracts.                         | Should   |
| FR-AI-01  | A chat assistant answers service questions using company documents (RAG), with source links. | Could    |
| FR-AI-02  | Job duration is predicted from property features to improve scheduling.                      | Could    |

## 5. Non-functional requirements

| ID           | Category        | Requirement                                                                                               |
| ------------ | --------------- | --------------------------------------------------------------------------------------------------------- |
| NFR-PERF-01  | Performance     | Public pages: Largest Contentful Paint < 2.5 s on 4G mobile.                                              |
| NFR-PERF-02  | Performance     | Quote submission responds in < 1 s (p95).                                                                 |
| NFR-SEO-01   | SEO             | All public pages server-rendered with unique titles, meta descriptions and LocalBusiness structured data. |
| NFR-A11Y-01  | Accessibility   | Public site meets WCAG 2.1 AA (supports AODA obligations).                                                |
| NFR-SEC-01   | Security        | All traffic over HTTPS; HSTS enabled.                                                                     |
| NFR-SEC-02   | Security        | Passwords hashed with argon2id; no plaintext secrets in the repo.                                         |
| NFR-SEC-03   | Security        | Public forms are rate-limited and bot-protected.                                                          |
| NFR-SEC-04   | Security        | Every state change on jobs, quotes, invoices and payments is written to an audit log.                     |
| NFR-SEC-05   | Security        | No card data touches our servers (Stripe-hosted fields/Checkout).                                         |
| NFR-PRIV-01  | Privacy         | Personal data stored in a Canadian region (ADR-0005).                                                     |
| NFR-PRIV-02  | Privacy         | Marketing email/SMS only with recorded express consent (CASL).                                            |
| NFR-REL-01   | Reliability     | 99.5% monthly uptime for public pages.                                                                    |
| NFR-REL-02   | Reliability     | Daily database backups, restore tested quarterly.                                                         |
| NFR-MAINT-01 | Maintainability | Core modules have automated tests; CI must pass before merge.                                             |
| NFR-SCALE-01 | Scalability     | Adding a new city requires configuration only, no code change.                                            |

## 6. Business rules

| ID    | Rule                                                                                        |
| ----- | ------------------------------------------------------------------------------------------- |
| BR-01 | HST in Ontario is 13% and is shown separately on quotes and invoices.                       |
| BR-02 | Jobs above 3 storeys require a crew with rope-access or equivalent certification.           |
| BR-03 | Exterior work is postponed in rain, high wind or below the crew's safe working temperature. |
| BR-04 | Quotes expire after 30 days; accepted quotes keep their original prices.                    |

## 7. Out of scope (for now)

Native mobile apps, French-language site, payroll, inventory management.

## 8. Open questions

- Which cities at launch?
- Residential-first, commercial-first, or both?
- Will we use a field-service tool (e.g. Jobber) for operations instead of building Phase 3?

> Business rules and legal items here are working assumptions; verify before launch.
