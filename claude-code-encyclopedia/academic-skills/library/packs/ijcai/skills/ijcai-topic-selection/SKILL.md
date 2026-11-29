---
name: ijcai-topic-selection
description: Use when deciding whether a paper belongs at IJCAI rather than AAAI, NeurIPS, or ICAPS. Tests the claim against what IJCAI reviews. Does not audit the PDF or write a response.
---

# IJCAI topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://proceedings.ijcai.org/info

## The claim test

Write the contribution as an AI result for the main track. The page table on proceedings.ijcai.org is a camera-ready table, not the submission cap. For the cycle that page describes, it allows an accepted paper 7 content pages plus 2 pages that contain only acknowledgements, ethical impact, ethics, contributions, or references, with up to 2 extra pages sold. This pack does not store a submission cap, because the 2026 call URL we opened was not the live call. Take the cap from the current call, and do not use 7 unless that call says 7.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what AAAI reviews, not what IJCAI reviews | AAAI | Move it or rewrite the claim |
| A page cap copied from AAAI | You may format the wrong file | Open the IJCAI call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what AAAI reviews, not what IJCAI reviews | Reviewers have no IJCAI question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `ijcai-submission` |

## Output

```text
[IJCAI topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or IJCAI>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether AAAI, NeurIPS, or ICAPS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
