---
name: acmmm-author-response
description: Use when ACM Multimedia has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# ACM Multimedia author response

Use this after `acmmm-review-process` has ranked the comments. Do not use it to design a new paper.

The 2026 dataset-track page listed a rebuttal. Main-track response rules were not in that excerpt. Open the track page. Do not assume a one-page PDF.

Instructions: https://2026.acmmm.org/site/author-instructions.html

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| Response used to move the paper to another track | Tracks are not a rebuttal outcome | Answer the reviews you have |
| A new dataset link that was missing at submission | Reviewers may not accept new material | Follow the current response rules |
| Author names in the response on an anonymous track | Anonymity break | Remove them |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `acmmm-reproducibility` or omit it |

## Output

```text
[ACM Multimedia response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
