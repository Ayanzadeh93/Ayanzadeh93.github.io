---
name: soda-topic-selection
description: Use when deciding whether a paper belongs at SODA rather than STOC, FOCS, or ICALP. Tests the claim against what SODA reviews. Does not audit the PDF or write a response.
---

# SODA topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.siam.org/

## The claim test

Write the contribution as a discrete-algorithms result. A machine-learning empirical paper belongs at an ML venue. SODA proceedings have used SIAM format. Confirm the current call. No page cap is stored.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what STOC reviews, not what SODA reviews | STOC | Move it or rewrite the claim |
| A page cap copied from STOC | You may format the wrong file | Open the SODA call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what STOC reviews, not what SODA reviews | Reviewers have no SODA question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `soda-submission` |

## Output

```text
[SODA topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or SODA>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether STOC, FOCS, or ICALP is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
