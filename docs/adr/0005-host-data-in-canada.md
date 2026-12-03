# ADR-0005: Host personal data in a Canadian region

- **Status:** Proposed
- **Date:** 2026-11-28
- **Deciders:** Project lead
- **Related:** ADR-0004, `requirements/srs.md` (NFR-SEC, NFR-PRIV)

## Context

We will store personal information: names, phone numbers, email addresses, home and building
addresses, sometimes access notes ("gate code", "key under mat"). Private-sector businesses in
Canada are governed by **PIPEDA**. Commercial clients (property managers, condo boards) may ask
where their data is stored. Access notes and addresses are sensitive because they reveal when
and how a property can be entered.

> Note: this is an engineering decision record, not legal advice. Confirm obligations with a
> qualified advisor before launch.

## Decision drivers

1. Reassure customers and commercial clients about data location
2. Simplify privacy obligations
3. Low latency for Ontario users
4. Keep costs low at start

## Options considered

### Option A — Provider default region (often US)

- Pros: cheapest/simplest; widest feature availability.
- Cons: harder conversation with commercial clients; data crosses the border.

### Option B — Canadian region for the database and file storage

- Pros: data at rest stays in Canada; low latency; easy to state in the privacy policy.
- Cons: some managed services or features may not be offered in Canadian regions.

## Decision

We will use **Option B**: the primary database and file storage (job photos) are created in a
Canadian region (e.g. AWS `ca-central-1`, or the equivalent offered by the chosen managed
provider). The CDN and edge functions may serve from global locations but must not store
personal data.

## Consequences

- **Positive:** a clear, simple privacy story; good latency.
- **Negative:** must check region support before choosing each new service.
- **Follow-ups:** document every third-party processor (email, SMS, payments) and where it
  stores data in the privacy policy; encrypt access notes at the application level.
