---
name: vis-workflow
description: Use when ordering an IEEE VIS full paper from a frozen encoding claim through the VGTC template and a possible desk reject. Does not write the sections.
---

# IEEE VIS workflow

Use this to sequence a full paper. Other tracks have other calls.

VIS 2026 guidelines: https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines. Template notes: https://tc.computer.org/vgtc/publications/journal. The template changed in 2024 and the page says it continues to evolve, with an update expected around December 2025 or January 2026. Download it again before you build.

## Order of work

1. Freeze the encoding and the task with `vis-topic-selection`.
2. If people take part, finish `skills/shared/study-ethics/` before more sessions.
3. Lock the evidence with `vis-experiments` and `vis-reproducibility`.
4. Write related work with `vis-related-work`.
5. Run `vis-submission`. The 2026 cap is 9 content pages plus up to 2 pages for references, supplemental links, figure credits, and acknowledgements.
6. After reviews, run `vis-review-process`. No rebuttal length is stored.
7. After acceptance, run `vis-camera-ready`. VIS full papers go through a journal production path. Confirm VGTC.

Papers can be desk-rejected before review for scope, language that blocks communication, formatting, or being obviously below the venue. Do not leave formatting for the last night.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| An old VGTC template from before the 2024 change | Formatting desk reject | Download the current kit |
| Ethics statement written after the study | You cannot undo consent | Stop and use the study-ethics skill |
| A CHI or CVPR template used to draft the page count | The count is meaningless | Rebuild in the VIS template, then count |
| Rebuttal written in a CVPR one-page shape | Wrong artifact if VIS did not ask for that | Read the live mail |

## Output

```text
[VIS workflow] <stage>
[Encoding and task named] yes/no
[Template year] current / old / unchecked
[Ethics] done / not a human study / missing
[Next skill] vis-<stage>
```

## Reverify each cycle

- Full-paper deadline and timezone.
- The template revision date.
- Whether a rebuttal exists.
- https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines
