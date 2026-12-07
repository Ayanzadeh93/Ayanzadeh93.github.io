---
name: gecco-review-process
description: Use when GECCO decisions arrive or to rehearse them: per-track double-blind review, stated criteria, a 40% cap on full papers per track, and poster offers. Does not write a response.
---

# GECCO review process

## How it decides

Each paper is reviewed double-blind inside its track. The call lists significance, technical soundness, novelty, clarity, writing quality, relevance and, where it applies, enough information to replicate.

A track may accept at most the ceiling of 40% of its submitted full papers as full papers. There is no such cap on poster acceptance, and track chairs set the minimum quality. So a good full paper can come back as a poster.

## Rehearse

| Criterion | Question to ask your draft |
|---|---|
| Significance | Who changes their algorithm after reading this? |
| Soundness | Same budgets, tuned baselines, corrected tests? |
| Novelty | What is left after the reduction against old operators? |
| Clarity | Can the pseudocode be implemented? |
| Replication | Seeds, parameters, code? |

## When the result comes

- Full paper: plan the camera-ready by 9 April.
- Poster offer for a full submission: weigh the companion proceedings and four pages against a stronger resubmission elsewhere. Check how the offer states length.
- Rejection: group comments into fix by writing, by runs, or by idea. Choose PPSN, a journal or the next GECCO.

The call describes no rebuttal. Do not plan on one, and take disputes about process, not judgment, to the chairs.

## Self-review form

Score your draft from 1 to 5 on each stated criterion and write one sentence of evidence per score. Any criterion at 2 or below is the next work item. Then ask a colleague to do the same without seeing yours. Where you differ by two points, the paper is not saying what you think it says.

## Why good papers become posters

With a fixed share per track, the usual differences are: tuned strong baselines, a test of the explanation and not only the performance, and scaling evidence. Check these three before submitting.

## Transfers

A transfer offer comes before review. Accept when the other track's reviewers know your method better. Declining without withdrawing may lead to desk rejection, so answer.

## Output

```text
[Decision] full / poster / reject
[Concerns] writing <n>, runs <n>, idea <n>
[Next] <venue or action by date>
```

## Reverify each cycle

- Cap, criteria, response phase.
