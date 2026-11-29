---
name: pods-topic-selection
description: Use when deciding whether a paper belongs at PODS rather than SIGMOD, ICDT, or LICS. Tests the claim against what PODS reviews. Does not audit the PDF or write a response.
---

# PODS topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://2027.sigmod.org/

## The claim test

Write the contribution as a database-theory result. SIGMOD is the systems track at the same meeting and has a stored 12-page cap. Do not apply that cap to PODS until the PODS call says so.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what SIGMOD reviews, not what PODS reviews | SIGMOD | Move it or rewrite the claim |
| A page cap copied from SIGMOD | You may format the wrong file | Open the PODS call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what SIGMOD reviews, not what PODS reviews | Reviewers have no PODS question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `pods-submission` |

## Output

```text
[PODS topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or PODS>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether SIGMOD, ICDT, or LICS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
