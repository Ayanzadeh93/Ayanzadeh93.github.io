---
name: fse-author-response
description: Use when FSE has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# FSE author response

Use this after `fse-review-process` has ranked the comments. Do not use it to design a new paper.

No FSE response length is stored. Read the research-track call. Do not import an ICSE rebuttal.

Instructions: https://conf.researchr.org/track/fse-2026/fse-2026-how-to-submit

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new study in the response | Different paper | Delete it |
| Track change requested in the response | Tracks are chosen at submission | Answer the reviews you have |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `fse-reproducibility` or omit it |

## Output

```text
[FSE response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
