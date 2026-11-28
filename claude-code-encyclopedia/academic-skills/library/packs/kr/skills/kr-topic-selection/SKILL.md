---
name: kr-topic-selection
description: Use when deciding whether a paper belongs at KR rather than AAAI, IJCAI, or ICAPS. Tests the claim against what KR reviews. Does not audit the PDF or write a response.
---

# KR topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://kr.org/

## The claim test

Write the contribution as a knowledge-representation result: a logic, a reasoning method, or a complexity result about one. An empirical ML paper belongs at an ML venue.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what AAAI reviews, not what KR reviews | AAAI | Move it or rewrite the claim |
| A page cap copied from AAAI | You may format the wrong file | Open the KR call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what AAAI reviews, not what KR reviews | Reviewers have no KR question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `kr-submission` |

## Output

```text
[KR topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or KR>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether AAAI, IJCAI, or ICAPS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
