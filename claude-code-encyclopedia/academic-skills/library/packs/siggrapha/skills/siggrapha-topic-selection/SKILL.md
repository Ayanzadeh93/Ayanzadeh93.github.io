---
name: siggrapha-topic-selection
description: Use when deciding whether a paper belongs at SIGGRAPH Asia rather than SIGGRAPH, EG, or IEEE VR. Tests the claim against what SIGGRAPH Asia reviews. Does not audit the PDF or write a response.
---

# SIGGRAPH Asia topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://asia.siggraph.org/

## The claim test

Write the contribution as a computer-graphics result. SIGGRAPH and SIGGRAPH Asia are different conferences. Do not reuse the SIGGRAPH pack's page cap. A vision paper belongs at CVPR.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what SIGGRAPH reviews, not what SIGGRAPH Asia reviews | SIGGRAPH | Move it or rewrite the claim |
| A page cap copied from SIGGRAPH | You may format the wrong file | Open the SIGGRAPH Asia call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what SIGGRAPH reviews, not what SIGGRAPH Asia reviews | Reviewers have no SIGGRAPH Asia question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `siggrapha-submission` |

## Output

```text
[SIGGRAPH Asia topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or SIGGRAPH Asia>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether SIGGRAPH, EG, or IEEE VR is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
