---
name: sc-review-process
description: Use when rehearsing SC peer review or reading SC reviews: three to four reviewers, double-anonymous paper, appendix review, rebuttal, shepherding and conflict rules. Does not write the rebuttal.
---

# SC review process

## What the call says happens

Each paper gets three to four reviews from committee experts. The paper is double-anonymous. The appendices are potentially double-open: their reviewers know author names and need not give their own. AD/AE material is considered at every stage of review. Authors write a rebuttal, reviewers consider it, decisions come out, and some papers are shepherded for changes.

The pages read on 2026-12-07 do not publish scoring scales, a rubric for paper reviewers or an acceptance rate. The reproducibility page says a rubric for appendices is to be released before the paper deadline.

## Rehearsal by area reviewer

Give a colleague the ten pages and one of these hats:

| Hat | First attack |
|---|---|
| Systems operator | Would this survive a shared machine with failures and other jobs? |
| Algorithm theorist | What is the communication lower bound and how far are you? |
| Library maintainer | The current release has this option. Did you turn it on? |
| ML specialist | Accuracy at equal data and equal tuning? |
| Reproducibility reviewer | Which script makes Figure 6? |

Ask them for three sentences: the contribution, the weakest figure, the missing experiment. If the first sentence is wrong, rewrite the introduction before anything else.

## Reading real reviews

Sort every comment into one of four bins:

1. Factual error by the reviewer, with the paper line that answers it.
2. Fair gap that existing data closes.
3. Fair gap that needs a new run.
4. Disagreement about significance.

Bin 3 is limited by queue time and by the days available. Bin 4 is answered with consequence, who would use this and when, not with more adjectives.

## Weight of the appendix

Because appendix assessment reaches the committee, an AD that is empty without a reason, or that contradicts the paper's hardware, can colour the decision. Reread both documents side by side before the AD deadline.

## Shepherding

If the paper is conditionally on a shepherd, ask for the list of required changes in one message and agree on what done means for each. Final paper is due 30 August 2027, so a shepherd cycle sits inside July and August.

## Awards decided later

Best Paper, Best Student Paper and Best Reproducibility Advancement nominations arise during review; winners are chosen by a committee that attends the talks.

## If rejected

Notification on 1 July leaves time to repair and aim at a venue whose deadline you check yourself, for example IPDPS, PPoPP or HPDC, or at an SC research poster, which closes 2 August 2027. Do not submit elsewhere while SC still holds the paper.

## Output

```text
[Reviews] <n>, bins: error <n>, have data <n>, need run <n>, significance <n>
[Appendix concerns] <list or none>
[Next] rebuttal / shepherd list / retarget <venue>
```

## Reverify each cycle

- Review count, anonymity of appendices, shepherding and rubric pages.
