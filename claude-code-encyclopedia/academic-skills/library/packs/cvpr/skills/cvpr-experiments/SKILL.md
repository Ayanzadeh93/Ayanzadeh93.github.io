---
name: cvpr-experiments
description: Use when choosing CVPR evidence for one visual claim. Covers a matched comparison, a failure case, and what the method costs. Does not fill the OpenReview form.
---

# CVPR experiments

Use this to decide which results go in the main paper. Reproducibility details belong to `cvpr-reproducibility`. Extra grids belong to `cvpr-supplementary`.

## The four questions the main paper must answer

1. Does it work on the visual task, against a baseline trained and measured the same way?
2. Why did it work: one ablation or one control that removes the piece you claim matters?
3. When does it fail: one figure a reviewer will find if you do not show it?
4. What does it cost: the resolution, data, and compute the comparison actually used?

If a new run does not answer one of these, it does not go in the 8-page body.

Match the baseline. Same split, same input resolution, same metric. A gain against a weaker setup is not a result. If you cannot match it, say what differed.

A number in the paper needs a run behind it. Do not type a cell from memory.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Main claim depends on a table that is only in the supplement | Reviewers can miss the claim | Move that table into the body or narrow the claim |
| Baseline uses different data or a different metric | The comparison does not support the sentence above it | Rematch or relabel the sentence |
| No failure case | The paper reads as a demo | Add the case you already have, including a loss |
| A gain with no seed, split, or run count where the method is stochastic | The number is not interpretable | Report the runs you have or delete the extra precision |
| Claim of a new dataset with no stated split | The benchmark cannot be compared | Define train, validation, and test before submission |

## Output

```text
[CVPR experiments] sufficient / missing
[Matched comparison] <baseline, split, metric>
[Ablation that tests the claim] <name or missing>
[Failure case] <figure or missing>
[Numbers with no run] <list or none>
```

## Reverify each cycle

- Datasets the current call restricts or asks you to license.
- Whether efficiency or compute reporting is mandatory that year. If a form exists, fill it from logs. Do not invent GPU-hours.
- Metric definitions on the benchmark's own page, not from a memory of last year's table.
