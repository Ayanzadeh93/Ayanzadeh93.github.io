---
name: fpga-review-process
description: Use when FPGA reviews arrive or the decision is out. Reads them by category, explains the poster outcome, and picks what a rebuttal could change. Does not write it.
---

# FPGA review process

Use this first, for an hour, before typing a reply.

Call: https://www.isfpga.org/call-for-papers/

## How it runs

Double-blind reviews, an optional rebuttal to reviewers' questions that the committee considers in its final deliberation, then one of: accepted in your category, accepted as a poster, rejected. Long does not become short. Artifacts have no influence. In the 2027 cycle the rebuttal ran 22 to 27 November and decisions were due 8 December 2026.

## What reviewers in this field mean

| They write | Usually | Strongest answer |
|---|---|---|
| "Comparison is unfair" | Node, precision, or tool mismatch | A rerun, or raw numbers you already print |
| "Incremental" | The mechanism is not visible | Name the structural difference in one line |
| "Why FPGA?" | GPU case missing or weak | System numbers at equal latency |
| "Limited benchmarks" | Overfitted to a family | The circuits that got worse |
| "Not post-route" | They could not tell | Point to it, or give the number from the report |
| "HLS could do this" | Design effort unclear | HLS result, if you have it |
| "Engineering" | No transferable lesson | What another designer would reuse |
| "Out of scope" | Fabric not central | The dependency sentence from page 1 |

Mark each comment: **fact** (in the paper), **report** (in saved build reports, not in the paper), **run** (needs compile), **taste**. Facts and reports can be used at once. Runs depend on your compile time: estimate it before promising.

## Reading scores across reviewers

Look for a champion. In a discussion, one informed reviewer who wants the paper counts for more than three mild ones. Find what that person likes and make sure the rebuttal gives them ammunition on the points others raised.

## Accepted as a poster

Accept or withdraw is a decision for all authors. Ask the chairs what a poster acceptance means for publication (abstract or paper, in proceedings or not) before choosing, because originality rules at the next venue depend on it. The call does not spell this out.

## Rejected

Was it belief (stage, fairness), interest (mechanism, scope), or size (one idea in ten pages)? Belief: rerun and send to FCCM or FPL. Interest: rewrite or change field. Size: the six-page version.

## Output

```text
[FPGA reviews] n <n> · champion <reviewer or none>
[Deciding issue] <belief / interest / size>: <comment>
[Can use now] fact <n>, report <n> · [Needs compile] <n>, hours <x>
[Taste] <n> ignored
[If poster] questions for chairs: <list>
[Next] rebuttal / camera-ready / <venue>
```

## Reverify each cycle

- Outcomes, and what a poster acceptance publishes.
