---
name: socg-topic-selection
description: Use when deciding whether a paper belongs at SoCG rather than SODA, STOC, or a graphics venue if the claim is a system. Tests the claim against what SoCG reviews. Does not audit the PDF or write a response.
---

# SoCG topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.computational-geometry.org/

## The claim test

Write the contribution as a computational-geometry result: an algorithm, a proof, or a bound. A meshing system with no geometric theorem may belong at a graphics venue.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what SODA reviews, not what SoCG reviews | SODA | Move it or rewrite the claim |
| A page cap copied from SODA | You may format the wrong file | Open the SoCG call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what SODA reviews, not what SoCG reviews | Reviewers have no SoCG question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `socg-submission` |

## Output

```text
[SoCG topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or SoCG>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether SODA, STOC, or a graphics venue if the claim is a system is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
