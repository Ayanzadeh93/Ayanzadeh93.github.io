---
name: focs-author-response
description: Use when FOCS has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# FOCS author response

Use this after `focs-review-process` has ranked the comments. Do not use it to design a new paper.

No FOCS response length is stored. Read the current call. Do not assume a rebuttal exists. A new theorem in a response is a new paper.

Instructions: https://sanjeevkhanna.org/FOCS2026_CFP.html

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new theorem in the response | Different paper | Delete it |
| Response cites pages the committee was not required to read as if they were the paper | The answer misses the review model | Point at the first ten pages |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `focs-reproducibility` or omit it |

## Output

```text
[FOCS response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
