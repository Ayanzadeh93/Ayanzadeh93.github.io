---
name: isca-author-response
description: Use when ISCA has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# ISCA author response

Use this after `isca-review-process` has ranked the comments. Do not use it to design a new paper.

No ISCA response length is stored. Read the current instructions. Do not add a new structure.

Instructions: https://iscaconf.org/isca2026/submit/guidelines.php

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new design point in the response | Different paper | Delete it |
| A link that adds a graph the PDF does not contain | The paper is not self-contained | Put the graph in the 11 pages or drop it |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `isca-reproducibility` or omit it |

## Output

```text
[ISCA response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
