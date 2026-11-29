---
name: hri-author-response
description: Use when HRI has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# HRI author response

Use this after `hri-review-process` has ranked the comments. Do not use it to design a new paper.

No HRI response length is stored. The 2026 page described a two-stage review with a program-committee meeting. Read the current instructions before you draft a response. Do not add a new study.

Instructions: https://humanrobotinteraction.org/2026/full-papers/

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new user study in the response | Different paper | Delete it |
| Identity in a video link added for the reviewers | Anonymity break | Remove it or anonymize the file |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `hri-reproducibility` or omit it |

## Output

```text
[HRI response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
