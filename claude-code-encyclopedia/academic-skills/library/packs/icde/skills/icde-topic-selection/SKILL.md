---
name: icde-topic-selection
description: Use when deciding whether a paper belongs at ICDE rather than SIGMOD, VLDB, or ICDE's industry track. Tests the claim against what ICDE reviews. Does not audit the PDF or write a response.
---

# ICDE topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.computer.org/

## The claim test

Write the contribution as a data-engineering result: a system, a query method, or a study of data at scale. A machine-learning paper that uses a table as one benchmark belongs at an ML venue.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what SIGMOD reviews, not what ICDE reviews | SIGMOD | Move it or rewrite the claim |
| A page cap copied from SIGMOD | You may format the wrong file | Open the ICDE call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what SIGMOD reviews, not what ICDE reviews | Reviewers have no ICDE question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `icde-submission` |

## Output

```text
[ICDE topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or ICDE>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether SIGMOD, VLDB, or ICDE's industry track is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
