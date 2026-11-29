---
name: popl-topic-selection
description: Use when deciding whether a paper belongs at POPL rather than PLDI, ICFP, or LICS. Tests the claim against what POPL reviews. Does not audit the PDF or write a response.
---

# POPL topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://popl26.sigplan.org/

## The claim test

Write the contribution as a programming-languages theory result: a semantics, a type system, or a proof. An empirical compiler paper belongs at PLDI.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what PLDI reviews, not what POPL reviews | PLDI | Move it or rewrite the claim |
| A page cap copied from PLDI | You may format the wrong file | Open the POPL call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what PLDI reviews, not what POPL reviews | Reviewers have no POPL question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `popl-submission` |

## Output

```text
[POPL topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or POPL>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether PLDI, ICFP, or LICS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
