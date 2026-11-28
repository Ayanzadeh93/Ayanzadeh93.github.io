---
name: cvpr-workflow
description: Use when ordering a CVPR campaign from a frozen claim to submission, the one-page response, camera-ready, and the talk or poster. Does not write those artifacts.
---

# CVPR workflow

Use this to sequence the work. Hand off to the stage skill instead of doing that stage here.

Dates move. Read the current dates page before putting a day on a calendar: https://cvpr.thecvf.com/

## Order of work

1. Freeze one claim with `cvpr-topic-selection`. Stop new ideas after this.
2. Lock the teaser figure and the one comparison with `cvpr-experiments` and `cvpr-writing-style`.
3. Write related work with `cvpr-related-work` while the experiment list is still short.
4. Split extra material with `cvpr-supplementary`. The main PDF has to stand alone.
5. Run `cvpr-submission` in the last two weeks, not the last night.
6. After reviews, run `cvpr-author-response`. Do not start a new paper.
7. After acceptance, run `cvpr-camera-ready`, then `cvpr-oral` or `cvpr-poster` for the slot you were given.

CVPR usually separates abstract registration, the paper PDF, and the supplementary file. Confirm which of those exist this year. A supplement deadline does not let you change the main PDF.

## What slips

| Finding | Result | Fix |
|---|---|---|
| Experiments still changing at the paper deadline | The PDF and the OpenReview abstract disagree | Freeze the claim and the main table one week earlier |
| Supplement used to hold a result the claim needs | Reviewers can ignore it | Move that result into the 8-page body or narrow the claim |
| Rebuttal week spent on a new idea | The response is over the one-page limit | Answer only the reviews that can change the decision |
| Talk built from the paper PDF the night before | The slot expires mid-method | Use `cvpr-oral` or `cvpr-poster` as soon as the session type is known |

None of these is a style-file desk reject. Missing the paper deadline is. Confirm whether the deadline is described as unmovable before you tell the user it is.

## Output

```text
[CVPR workflow] <stage you are in>
[Frozen claim] yes/no
[Next skill] cvpr-<stage>
[Deadline still unchecked] <name of the dates page item>
```

## Reverify each cycle

- Whether abstract registration is a separate cutoff.
- The paper deadline and the supplementary deadline, and whether the main PDF is frozen at the paper deadline.
- The response window and whether it is a one-page PDF.
- The camera-ready date and the session-type notification (oral, highlight, poster).
