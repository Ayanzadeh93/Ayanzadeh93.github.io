---
name: ec-author-response
description: Use when EC has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# EC author response

Use this after `ec-review-process` has ranked the comments. Do not use it to design a new paper.

No EC response length is stored. The 2026 call listed decisions but not a rebuttal format in the excerpt used here. Read the current instructions. Do not add a new mechanism.

Instructions: https://ec26.sigecom.org/call-for-contributions-acm/papers/

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new mechanism in the response | Different paper | Delete it |
| Author names on a response the call keeps anonymous | Anonymity break | Remove them |
| A proof that exists only as a link | Reviewers may not open it | Put the argument in the response text |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `ec-reproducibility` or omit it |

## Output

```text
[EC response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
