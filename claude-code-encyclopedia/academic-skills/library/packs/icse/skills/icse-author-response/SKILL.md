---
name: icse-author-response
description: Use when ICSE has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# ICSE author response

Use this after `icse-review-process` has ranked the comments. Do not use it to design a new paper.

No ICSE response length is stored on the page used here. Read the current research-track instructions. Stay anonymous. Do not add a study.

Instructions: https://conf.researchr.org/track/icse-2026/icse-2026-research-track

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new study in the response | Different paper | Delete it |
| Email to a reviewer | The call says to write only to the chairs | Do not send it |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `icse-reproducibility` or omit it |

## Output

```text
[ICSE response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
