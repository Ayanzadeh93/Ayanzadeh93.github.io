---
name: cvpr-reproducibility
description: Use when recording how a CVPR result was produced. Covers the split, metric, command, and seed behind the main number. Does not design the experiment.
---

# CVPR reproducibility

Use this after `cvpr-experiments` has chosen the main result. The public code release, if the year requires one, belongs to `cvpr-artifact`.

## The recipe for the main number

Write one ledger row for the result the abstract quotes:

- Dataset name and the exact split file or list of ids.
- Metric, including the evaluation script or the leaderboard definition.
- The command, config, and commit that produced the number.
- Seeds or run count. If you ran once, write once.
- Hardware only if you measured it. Do not estimate it to look thorough.

Mark anything not yet run as planned. A planned row cannot appear as a result.

If the official split is ambiguous, say which files you held out. Do not rename a random subset as the standard test set.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Abstract number has no ledger row | The result is not auditable | Add the row or remove the number |
| Test set used to pick checkpoints | The comparison is inflated | Pick on validation and say so |
| Command points at a private path or a named server | Identity leak, and nobody else can run it | Replace with a relative path before anything is uploaded |
| Seed reported for a run you did not launch | Fabricated evidence | Report the runs that exist |
| Code link in the review PDF | Anonymity and external-link risk | Keep code out of the review PDF unless the call allows an anonymous artifact |

## Output

```text
[CVPR recipe] complete / gaps
[Main number] <metric and value>
[Split] <file or id list>
[Command and commit] <or missing>
[Runs] <count>
[Planned rows that leaked into the paper] <list or none>
```

## Reverify each cycle

- What the current call requires in the paper versus in an artifact.
- Whether a compute or resource form is mandatory, and which fields.
- The benchmark's official split and metric for this year's data.
