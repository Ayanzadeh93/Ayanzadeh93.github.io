---
name: iros-reproducibility
description: Use when recording how an IROS robot or simulation result was produced. Covers the platform, the seed or the trial count, and what the video does not contain. Does not design the experiment.
---

# IROS reproducibility

Use this after `iros-experiments` has chosen the evidence. A public code release belongs to `iros-artifact`.

## What to record

One row for the number the abstract quotes:

- Robot model, or simulator and version.
- Task and metric.
- Trial count. A single demo is a demo, not a mean.
- The command, controller gains, or checkpoint that produced the run.
- What you will not release, and why.

Mark anything not yet run as planned. A planned trial cannot appear as a result.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Abstract number with no trial behind it | The result is not auditable | Add the row or remove the number |
| Simulator version missing | Nobody can rerun it | Write the version you used |
| A mean with no trial count | The table hides the sample | Add the count |
| Planned runs written as completed | Fabricated evidence | Mark them planned or delete them |
| The ledger names the lab in a file you will upload | Anonymity break | Keep the ledger out of the review PDF |

## Output

```text
[IROS recipe] complete / gaps
[Result] <what the abstract claims>
[Trials] <count>
[Platform version] <or missing>
[Planned work written as done] <list or none>
```

## Reverify each cycle

- Whether PaperPlaza allows an anonymous code file, and the size cap.
- The 6 MB paper cap. A log dump does not go in the PDF.
