---
name: vis-reproducibility
description: Use when recording how an IEEE VIS study or case study was produced. Covers the task script, the encoding parameters, and what will not be released. Does not design the study.
---

# IEEE VIS reproducibility

Use this after `vis-experiments`. A public release is `vis-artifact`. People in the data also need `skills/shared/study-ethics/` and `skills/shared/datasets/`.

## What to record

One row for the result the abstract states:

- The task script, or the case-study dataset and why it was chosen.
- Encoding parameters a reader needs to rebuild the picture.
- Participant count and compensation, if there were participants.
- The analysis steps.
- What you will not release. Interview audio is not a default public file.

Planned sessions stay planned.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Abstract claim with no session or case behind it | The result is not auditable | Add the row or remove the claim |
| Encoding parameters missing | Nobody can rebuild the figure | Write them down |
| Protocol names the university in a double-blind PDF | Identity leak | Generalize it until camera-ready |
| Planned interviews written as completed | Fabricated evidence | Delete them |

## Output

```text
[VIS recipe] complete / gaps
[Evidence type] study / case / scenario
[Participants] <count or none>
[Encoding parameters] recorded / missing
[Not released] <list>
```

## Reverify each cycle

- What an anonymous supplement may contain.
- Institutional rules on interview data. This skill is not those rules.
