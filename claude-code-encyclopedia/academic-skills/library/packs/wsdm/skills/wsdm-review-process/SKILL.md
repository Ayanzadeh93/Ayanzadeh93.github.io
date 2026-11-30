---
name: wsdm-review-process
description: Use when a WSDM decision arrives: Main, Findings, or reject. Reads reviews by the stated criteria and settles the commit-or-withdraw choice. Does not draft a response.
---

# WSDM review process

Use this on decision day. The call describes no rebuttal, so the decision stands when you see it.

Call: https://www.wsdm-conference.org/2027/cffp.html

## How it was made

At least three committee members and one senior member, blind to authors. Associate Chairs could see authors, to check conflicts and integrity. Criteria: novelty, technical depth, elegance, practical or theoretical impact, presentation. Findings was considered in the same process.

## Findings: commit or withdraw

Committing means publication in the Findings track, presented only as a poster, and one author paying an eligible registration. Withdrawing leaves the work unpublished and free.

Ask in order:

1. What did reviewers say is missing? If it would take a month and lift the paper a level, withdrawing is reasonable.
2. Is it perishable? Agent benchmarks age in months. Publish.
3. Is it a resource or a negative result? Those are named as fitting. Publish.
4. Does a student need it now? It counts in this discussion.
5. Will everyone be at peace with a poster?
6. Can someone register at a non-student rate and attend, or arrange a presenter?

Agree in writing the same week. The call does not give the deadline for choosing, so find it in the decision message.

## Reading reviews

Make a row per comment:

| Criterion | Comment | True? | Where it arose | Cost |
|---|---|---|---|---|

"Where it arose" is the sentence that led the reviewer there. Three comments often share one such sentence.

Patterns at this venue:

- *"Not clear why this is WSDM."* The Web object was missing.
- *"Baselines weak."* Tuning budgets were not shown.
- *"Complicated."* Elegance. Remove a module and report what is lost.
- *"LLM evaluation unreliable."* No human sample.
- *"Dataset private."* No public counterpart.
- *"Ethics superficial."* Generic section.

## Rejected

Next desks by what was weak: novelty low and evidence strong, the short paper call or ECIR; Web fit, KDD or SIGIR; evidence, rerun and wait. Use the freshest reviews, and rewrite the first page before anything else.

## Accepted to Main

Go to `wsdm-camera-ready` today, for the author registration deadline that the call does not list.

## Output

```text
[WSDM decision] Main / Findings / reject
[Findings choice] commit / withdraw, reasons <n>, agreed by all, due <date from mail>
[Comments] novelty <n>, depth <n>, elegance <n>, impact <n>, presentation <n>
[Shared cause] <sentence in paper>
[Cost to fix] <days>
[Next] camera-ready / short / <venue>
```

## Reverify each cycle

- Findings rules, decision message deadline, and whether a response phase exists.
