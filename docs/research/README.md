# Research & Reports

This folder turns project work into **portfolio evidence**: an engineering journal, technical
reports, and, when there is something new to say, research papers.

## The pipeline

```
Engineering journal  ──►  Technical report  ──►  Blog post / talk  ──►  Research paper
 (daily, raw notes)       (per phase/feature)     (public, short)        (only with a real
                                                                          question + evaluation)
```

1. **Journal** (`engineering-journal.md`) — 5–15 lines whenever you learn, fix or measure
   something. This is the raw material; without it, reports get written from memory and are vague.
2. **Technical report** (`report-template.md`) — at the end of each phase or major feature.
   Describes the problem, design, implementation and **measured results**.
3. **Blog post** — a cut-down report for your portfolio site, LinkedIn or dev.to.
4. **Research paper** — only when you have a **research question** and an **evaluation**.

## Report vs research paper — the honest difference

A report says _"here's what we built and how well it works."_
A paper says _"here's a question, here's a method to answer it, here's evidence, here's what
it means beyond our project."_

Building a website is not research. **Measuring something about it can be.** Good candidate
questions for this project:

| Question                                                                                      | Method                                                                    | Phase |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----- |
| Does an instant price estimate increase quote-request conversion versus a plain form?         | A/B test, conversion rate, significance test                              | 2     |
| How accurately can job duration be predicted from property features? Which features matter?   | Regression / gradient boosting, cross-validation, feature importance      | 4     |
| Does RAG over company documents reduce wrong answers versus a plain LLM for customer support? | Build a test question set, compare answer accuracy and hallucination rate | 4     |
| What is the cost/latency trade-off of serverless vs container hosting at our traffic levels?  | Load testing (k6), cost modelling                                         | 4     |
| How effective are layered defences (rate limit + bot check) against form spam?                | Log analysis before/after                                                 | 1–2   |

These connect directly to your ML → deep learning → RAG → AWS roadmap.

## Habits that make reports credible

- **Measure before and after.** Record a baseline before changing anything.
- **Keep raw data** (anonymised) and the scripts that produced each chart in `research/data/`
  and `research/scripts/`, so results are reproducible.
- **State limitations.** Small sample, one city, one season. Reviewers trust honest papers.
- **Cite sources** for every claim that isn't your own result.
- **Never include real customer personal data** in reports — aggregate or anonymise.
