---
name: ismar-topic-selection
description: Use when deciding whether a paper belongs at ISMAR rather than IEEE VR, CHI, or SIGGRAPH. Tests the claim against what ISMAR reviews. Does not audit the PDF or write a response.
---

# ISMAR topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.ieeeismar.net/

## The claim test

Write the contribution as a mixed-reality or augmented-reality result. A vision-only tracking paper belongs at CVPR if there is no MR system or study. A user study needs the shared study-ethics skill.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what IEEE VR reviews, not what ISMAR reviews | IEEE VR | Move it or rewrite the claim |
| A page cap copied from IEEE VR | You may format the wrong file | Open the ISMAR call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what IEEE VR reviews, not what ISMAR reviews | Reviewers have no ISMAR question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `ismar-submission` |

## Output

```text
[ISMAR topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or ISMAR>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether IEEE VR, CHI, or SIGGRAPH is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
