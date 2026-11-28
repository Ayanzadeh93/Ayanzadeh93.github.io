---
name: cvpr-topic-selection
description: Use when deciding whether a paper belongs at CVPR or should go to ICCV, ECCV, WACV, 3DV, NeurIPS, or a journal. Tests that the claim is about visual data or visual computation, not only an application setting.
---

# CVPR topic selection

Use this before a draft exists. Do not audit page limits, write the rebuttal, or lay out the poster here.

Open the current call for papers before treating the scope notes below as final: https://cvpr.thecvf.com/Conferences/2026/AuthorGuidelines

## The claim test

Write the contribution in one sentence of the form "we change X so that a vision system can Y." If X is not an image, video, 3D observation, or the computation on one of those, CVPR is probably wrong.

A strong CVPR claim still names the visual evidence: a dataset, a benchmark, or a qualitative failure the method removes.

## Where it goes instead

| The paper is mostly about | Send it to | Why CVPR is the wrong desk |
|---|---|---|
| A new vision method or benchmark | CVPR, or ICCV in an odd year, or ECCV in an even year | Stay. Do not split the same paper across two of these in one cycle. |
| A known vision method in a new industry setting | WACV | The novelty is the setting. CVPR reviewers will call it incremental. |
| Geometry or reconstruction as the whole claim | 3DV, then CVPR if the current 3DV call is a poor fit | Confirm 3DV's scope that year before moving. |
| A learning theory or a general architecture with vision as one table | NeurIPS, ICML, or ICLR | The vision experiment is evidence, not the contribution. |
| A medical, robotics, or graphics system that uses an off-the-shelf detector | The venue for that system | CVPR is not a detector leaderboard. |

ICCV is not held every year. Do not invent an ICCV deadline in an even year. ECCV uses a single-column LNCS template, so a CVPR draft is not an ECCV draft.

## Desk-reject and early-reject risks

This stage cannot desk-reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| No visual input and no visual output in the claim | Reviewers have no CVPR question to answer | Move venue or rewrite the claim |
| "We apply X to domain Z" with Z doing all the work | Incremental for CVPR | WACV, or add a visual method claim you can defend |
| Same paper planned for CVPR and another archival vision conference in the same review window | Administrative rejection if both are under review | Pick one. Confirm the current dual-submission rule |
| Claim needs a user study as the main evidence | Out of scope for a vision method review | CHI or ASSETS if the claim is about people |

## Output

```text
[CVPR topic] submit / move / split-the-claim
[Claim] <one sentence>
[Visual evidence] dataset, benchmark, or failure case
[Better venue] <name or "CVPR">
[Do not submit because] <one line, or "none">
```

## Reverify each cycle

- The current CVPR subject areas and what they explicitly exclude.
- Whether ICCV or ECCV is the sibling meeting this year.
- WACV's application requirement, if the fallback is WACV.
- The dual-submission window on the current author guidelines.
