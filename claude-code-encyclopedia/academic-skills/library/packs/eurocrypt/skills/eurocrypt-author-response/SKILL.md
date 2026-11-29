---
name: eurocrypt-author-response
description: Use when Eurocrypt has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# Eurocrypt author response

Use this after `eurocrypt-review-process` has ranked the comments. Do not use it to design a new paper.

Eurocrypt 2026 listed a rebuttal from 8 December to 12 December 2025. No page cap for that rebuttal is stored. Confirm the year. Do not add a new construction.

Instructions: https://eurocrypt.iacr.org/2026/callforpapers.php

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new scheme in the rebuttal | Different paper | Delete it |
| Author names in the rebuttal PDF | The author list is hidden from reviewers | Remove them |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `eurocrypt-reproducibility` or omit it |

## Output

```text
[Eurocrypt response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
