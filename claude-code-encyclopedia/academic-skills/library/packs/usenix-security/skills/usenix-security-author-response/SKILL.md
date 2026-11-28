---
name: usenix-security-author-response
description: Use when USENIX Security has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# USENIX Security author response

Use this after `usenix-security-review-process` has ranked the comments. Do not use it to design a new paper.

No USENIX Security response length is stored. If the current call has no response, do not write one. If it has one, stay inside the posted limit and do not add a contribution.

Instructions: https://www.usenix.org/

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new contribution in the response | Different paper | Delete it |
| Identity in a response the call keeps anonymous | Anonymity break | Remove it |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `usenix-security-reproducibility` or omit it |

## Output

```text
[USENIX Security response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
