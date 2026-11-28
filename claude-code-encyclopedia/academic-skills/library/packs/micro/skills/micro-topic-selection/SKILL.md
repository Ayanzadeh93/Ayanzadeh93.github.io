---
name: micro-topic-selection
description: Use when deciding whether a paper belongs at MICRO rather than ISCA, HPCA, or ASPLOS. Tests the claim against what MICRO reviews. Does not audit the PDF or write a response.
---

# MICRO topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.microarch.org/

## The claim test

Write the contribution as a microarchitecture result. A design-automation flow belongs at DAC. Do not reuse the ISCA 11-page cap.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what ISCA reviews, not what MICRO reviews | ISCA | Move it or rewrite the claim |
| A page cap copied from ISCA | You may format the wrong file | Open the MICRO call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what ISCA reviews, not what MICRO reviews | Reviewers have no MICRO question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `micro-submission` |

## Output

```text
[MICRO topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or MICRO>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether ISCA, HPCA, or ASPLOS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
