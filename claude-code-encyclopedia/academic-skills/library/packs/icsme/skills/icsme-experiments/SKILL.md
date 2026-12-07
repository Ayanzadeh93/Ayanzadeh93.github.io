---
name: icsme-experiments
description: Use when designing or auditing the evaluation of an ICSME paper: subject systems, history-aware splits, baselines, manual labelling, statistics, and threats. Does not run experiments.
---

# ICSME experiments

## Subjects: say how they were chosen

Reviewers distrust "we selected popular projects". State the population, the filters, and the count after each filter.

```text
Illustration
GitHub Java repositories matching query ............ 4,812
at least 3 years of history ......................... 1,967
at least 500 issues linked to commits ..............   214
build succeeds on the study snapshot ...............    61
sampled, stratified by size .........................    30
```

Each filter is a limit on your claim. If only 61 of 214 projects build, your conclusions are about projects that still build, and the threats section should say so.

## Time is a variable here

Evolution data has an order. Random splits leak the future into training.

| Task | Split that respects history |
|---|---|
| Defect prediction | Train on releases before r, test on r and later |
| Bug localisation | Index the snapshot just before the bug report, not the current tree |
| Commit message or review comment generation | Cut by date, then deduplicate across the cut |
| Test selection | Replay builds in order; never use a later failure to select an earlier test |
| Anything with a language model | Report the model's stated training cut-off and add data after it, or probe for memorisation |

## Baselines

Include the simple one. For many maintenance tasks, change frequency, file size, textual retrieval, or "the developer who touched it last" is hard to beat. A technique that loses to the simple heuristic on half the subjects should say so and explain where it wins.

Give each baseline the same information and a comparable tuning budget. If a baseline cannot be run, describe the attempt: version tried, error, whether you contacted the authors.

## Manual analysis

Much of this field rests on humans reading changes.

1. Write the codebook before the main pass; revise it on a pilot only.
2. Two raters label independently.
3. Report agreement with the statistic suited to the design, and state the value before discussion, not after.
4. Report how disagreements were resolved.
5. Give the sample size reasoning. To estimate a proportion within 5 points at 95 percent confidence in a large population needs about 385 items; with 10 points, about 97.

## Statistics

- Many projects: report per-project effects, not only the pooled mean. One huge repository can carry an average.
- Paired comparisons across projects: a paired non-parametric test plus an effect size.
- Several questions and many comparisons: correct for multiplicity or say why not.
- Regression on process metrics: check collinearity between size, churn and age before interpreting coefficients.

## Mining hazards

| Hazard | Check |
|---|---|
| Tangled commits | Sample bug-fix commits and count unrelated changes |
| Renamed files | Follow renames or history breaks silently |
| Squash merges | Commit-level analysis may be coarser than it looks |
| Bots | Filter and report the filter; dependency bots inflate change counts |
| Forks and mirrors | Deduplicate before sampling |
| Issue labels | Verify a sample of "bug" issues are defects |

## Threats that mean something

Write each threat as: what could be wrong, which result it would change, what you did, what remains. Skip the generic line about results not generalising unless you say to what and why.

## Output

```text
[Subjects] population <>, filters <>, n <>
[Order] split respects time: yes / fix
[Baselines] simple <>, strongest <>
[Labelling] raters <>, agreement <>, n <>
[Per-project] reported: yes / no
[Largest threat] <>
```

## Reverify each cycle

- Whether the call adds method or open science requirements.
