# Design Doc: <Feature name>

- **Author:** <name> **Date:** YYYY-MM-DD **Status:** Draft | In review | Approved | Implemented
- **Requirements covered:** FR-XXX-NN, NFR-XXX-NN
- **Related ADRs:** ADR-NNNN

> A design doc is written **before** coding a non-trivial feature. It's cheaper to find a flaw
> in a two-page document than in two weeks of code. Write it, then sleep on it.

## 1. Problem

What user or business problem are we solving? Who is affected? What happens if we don't?

## 2. Goals and non-goals

- **Goals:** measurable outcomes ("a customer can book in under 2 minutes").
- **Non-goals:** what we are deliberately _not_ doing, so scope doesn't creep.

## 3. Constraints and assumptions

Budget, deadlines, legal rules, existing systems, team skills.

## 4. Proposed design

### 4.1 Overview

One paragraph + a diagram (sequence or component).

### 4.2 Data model

New/changed tables, columns, indexes, constraints. Show migrations needed.

### 4.3 API / interface

Server actions, routes, request/response shapes, error codes.

### 4.4 Key flows

Step by step, including the failure paths, not just the happy path.

## 5. Alternatives considered

At least one other approach, and why it lost.

## 6. Security and privacy

Use this checklist — answer each line:

- [ ] Who can call this? How is it authenticated?
- [ ] What authorization / ownership checks are needed?
- [ ] What input is untrusted? How is it validated and encoded on output?
- [ ] What personal data is stored? Is it needed? Who can see it?
- [ ] Can it be abused at volume (rate limits, cost)?
- [ ] What is logged? Are secrets/PII kept out of logs?
- [ ] What happens if a third-party dependency fails or is slow?

## 7. Testing plan

Unit, integration, end-to-end. Which edge cases?

## 8. Rollout and monitoring

Feature flag? Migration order? Which metrics/alerts show it's working or broken?

## 9. Open questions
