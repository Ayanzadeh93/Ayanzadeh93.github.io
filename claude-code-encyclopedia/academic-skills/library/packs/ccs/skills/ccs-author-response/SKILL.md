---
name: ccs-author-response
description: Use when CCS has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# CCS author response

Use this after `ccs-review-process` has ranked the comments. Do not use it to design a new paper.

No CCS response length is stored. Read the current rebuttal instructions. Stay anonymous. Do not add a new attack.

Instructions: https://www.sigsac.org/

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new vulnerability disclosed in the response | That is a different paper and may be unsafe to publish early | Do not add it |
| Public exploit link | Identity leak and a disclosure problem | Follow the year's rule |
| Response longer than the posted cap | Not reviewed, if a cap exists | Cut to the comments that can change the decision |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `ccs-reproducibility` or omit it |

## Output

```text
[CCS response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
