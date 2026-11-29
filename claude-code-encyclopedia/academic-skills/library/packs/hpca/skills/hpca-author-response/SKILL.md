---
name: hpca-author-response
description: Use when HPCA has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# HPCA author response

Use this after `hpca-review-process` has ranked the comments. Do not use it to design a new paper.

HPCA 2027 listed a revision and rebuttal window. No word cap is stored. Read the current instructions. Do not add a new structure. Do not treat the 2026 camera-ready page grant as a rebuttal rule.

Instructions: https://conf.researchr.org/track/hpca-2027/hpca-2027-main-conference

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new structure in the revision | Different paper | Delete it |
| Revision compiled to a previous year's camera-ready length | Wrong cap | Use the length the revision instructions give |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `hpca-reproducibility` or omit it |

## Output

```text
[HPCA response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
