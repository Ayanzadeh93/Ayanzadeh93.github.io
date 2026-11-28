---
name: sigmetrics-topic-selection
description: Use when deciding whether a paper belongs at SIGMETRICS rather than Performance, IMC, or NSDI. Tests the claim against what SIGMETRICS reviews. Does not audit the PDF or write a response.
---

# SIGMETRICS topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.sigmetrics.org/

## The claim test

Write the contribution as a performance-evaluation result: a measurement, a queueing model, or a methodology. A systems paper that reports one speedup belongs at the systems venue if the model is not the claim.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what Performance reviews, not what SIGMETRICS reviews | Performance | Move it or rewrite the claim |
| A page cap copied from Performance | You may format the wrong file | Open the SIGMETRICS call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what Performance reviews, not what SIGMETRICS reviews | Reviewers have no SIGMETRICS question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `sigmetrics-submission` |

## Output

```text
[SIGMETRICS topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or SIGMETRICS>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether Performance, IMC, or NSDI is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
