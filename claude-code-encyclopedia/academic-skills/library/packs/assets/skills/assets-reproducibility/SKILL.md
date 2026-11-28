---
name: assets-reproducibility
description: Use when recording how an ASSETS study or system result was produced. Covers the protocol, the assistive-technology version, and what cannot be released. Does not design the study.
---

# ASSETS reproducibility

Use this after `assets-experiments` has chosen the evidence. The public data release belongs to `assets-artifact` and `skills/shared/datasets/`.

## What to record

One row for the result the abstract quotes:

- Who took part, and the recruitment sentence you can actually support.
- Consent and compensation, in the words `study-ethics` already checked.
- Assistive technology, version, and settings.
- The task script.
- The command or analysis that produced the number, if there is a number.
- What you will not release, and why. Participant audio is not a default public artifact.

Mark anything not yet done as planned. A planned session cannot appear as a result.

Do not promise the community's data to make the paper look open.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Abstract number with no session behind it | The result is not auditable | Add the row or remove the number |
| Protocol names the university in the review PDF | Identity leak | Generalize until camera-ready |
| "Data available upon request" for recordings people did not agree to share | Do not ship them | Say they are not released |
| Screen-reader version missing | Nobody can rerun the task | Write the version you used |
| Planned interviews written as completed | Fabricated evidence | Mark them planned or delete them |

## Output

```text
[ASSETS recipe] complete / gaps
[Result] <what the abstract claims>
[Sessions] <count>
[Technology version] <or missing>
[Not released] <list and why>
[Planned work written as done] <list or none>
```

## Reverify each cycle

- What the call allows in an anonymous supplement.
- Institutional rules on storing human data. This skill is not those rules.
