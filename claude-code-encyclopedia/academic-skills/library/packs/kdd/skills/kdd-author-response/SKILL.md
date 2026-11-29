---
name: kdd-author-response
description: Use when KDD has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# KDD author response

Use this after `kdd-review-process` has ranked the comments. Do not use it to design a new paper.

No KDD response length is stored on the page used here. Read the current call. Do not add a dataset.

Instructions: https://kdd2026.kdd.org/research-track-call-for-papers/

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new dataset in the response | Different paper | Delete it |
| Cover-page tone in the response | The response is not the resubmission summary | Answer the reviews |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `kdd-reproducibility` or omit it |

## Output

```text
[KDD response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
