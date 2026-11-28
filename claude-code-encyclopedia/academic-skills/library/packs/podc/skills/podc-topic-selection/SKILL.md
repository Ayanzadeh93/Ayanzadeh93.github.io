---
name: podc-topic-selection
description: Use when deciding whether a paper belongs at PODC rather than DISC, PODC's theory siblings, or SOSP. Tests the claim against what PODC reviews. Does not audit the PDF or write a response.
---

# PODC topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.podc.org/

## The claim test

Write the contribution as a distributed-computing theory result: a model, an algorithm, or a lower bound. A systems paper that builds a service belongs at SOSP or OSDI.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what DISC reviews, not what PODC reviews | DISC | Move it or rewrite the claim |
| A page cap copied from DISC | You may format the wrong file | Open the PODC call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what DISC reviews, not what PODC reviews | Reviewers have no PODC question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `podc-submission` |

## Output

```text
[PODC topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or PODC>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether DISC, PODC's theory siblings, or SOSP is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
