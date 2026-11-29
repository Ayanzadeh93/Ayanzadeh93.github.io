---
name: osdi-workflow
description: Use when ordering an OSDI paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files.
---

# OSDI workflow

Use this to sequence the work. Hand off to the stage skill. Do not audit the PDF here.

Register the abstract on its own deadline. A paper PDF with no registered abstract is late even if the PDF is on time. Check the text block before you upload, because a format failure is a desk reject with no extension.

Dates move. Read the current call before you put a day on a calendar: https://www.usenix.org/conference/osdi27/call-for-papers

## Order of work

1. Freeze one claim with `osdi-topic-selection`.
2. Lock the evidence with `osdi-experiments` and the first page with `osdi-writing-style`.
3. Write related work with `osdi-related-work` while the evidence list is still short.
4. Split extra material with `osdi-supplementary`. The main file has to stand alone.
5. Run `osdi-submission` while you can still rebuild the PDF. Not the last hour.
6. After reviews, run `osdi-author-response` only if this year has a response. Do not start a new paper.
7. After acceptance, run `osdi-camera-ready`, then `osdi-oral` or `osdi-poster` for the slot you were given.

## What slips

| Finding | Result | Fix |
|---|---|---|
| Evidence still changing at the deadline | The PDF and the abstract disagree | Freeze the claim and the main result earlier |
| The result the claim needs is only in an appendix reviewers may skip | The paper does not contain the claim | Move it or narrow the claim |
| Response week spent on a new idea | The response is a different paper | Answer only the comments that can change the decision |
| Talk built from the PDF the night before | The slot expires mid-argument | Use the oral or poster skill when the session type is known |

Missing the deadline is the failure that matters. Confirm whether this year's deadline is described as unmovable before you tell the user it is.

## Output

```text
[OSDI workflow] <name>
[Frozen claim] yes/no
[Next skill] osdi-<stage>
[Unchecked] <the dates item you have not opened>
```

## Reverify each cycle

- Abstract deadline versus paper deadline, if both exist.
- Whether a checklist, a data-availability statement, or a submission number is a separate step.
- The response window, and whether a response exists at all.
- Camera-ready date and how the session type is announced.
