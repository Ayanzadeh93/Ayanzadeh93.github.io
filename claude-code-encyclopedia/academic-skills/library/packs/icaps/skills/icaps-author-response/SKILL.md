---
name: icaps-author-response
description: Use when ICAPS has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# ICAPS author response

Use this after `icaps-review-process` has ranked the comments. Do not use it to design a new paper.

ICAPS 2027 listed an author response. No length is stored. Stay anonymous. Do not add a new planner.

Instructions: https://icaps27.icaps-conference.org/calls/cfp/

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new domain in the response | Different paper | Delete it |
| Names in the response | Anonymity break | Remove them |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `icaps-reproducibility` or omit it |

## Output

```text
[ICAPS response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
