---
name: vis-writing-style
description: Use when revising IEEE VIS prose. Puts the encoding and the reading task on the first page, and refuses a model paper with a chart added at the end. Does not count pages.
---

# IEEE VIS writing style

Use this on the sentences. The 9+2 page count is `vis-submission`.

## What the first page has to do

Name the encoding and the task. A reader who stops there should know what a person can see that they could not see before. "We present a novel visualization system" is not a task.

Say who tried it, or that nobody has. Do not imply a user study you did not run.

The 2026 guidelines say poor language that precludes effective communication is a desk-reject reason. That means a reader cannot find the claim, not that the prose must be ornate. Short sentences. One claim. The teaser figure should be the encoding, not a pipeline diagram of every module.

Guidelines: https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines

## Failure table

| Finding | Result | Fix |
|---|---|---|
| The task appears only in the evaluation | Reviewers do not know what the picture is for | Move it to the first page |
| A user study implied by "participants preferred" with no study | The claim is larger than the evidence | Delete it or describe the sessions |
| The teaser is a system diagram and the encoding is on page six | The paper hides the contribution | Move the picture |
| Prose a careful reader cannot parse | The 2026 page allows a desk reject for that | Rewrite the claim in one sentence, then the rest |

## Output

```text
[VIS writing] ready / revise
[Encoding] <one line or missing>
[Task] <one line or missing>
[Study language] accurate / overclaimed
```

## Reverify each cycle

- Any required section in the current VGTC template.
- https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines
