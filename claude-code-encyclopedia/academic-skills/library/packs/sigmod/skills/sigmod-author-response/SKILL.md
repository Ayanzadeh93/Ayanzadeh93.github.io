---
name: sigmod-author-response
description: Use when SIGMOD has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# SIGMOD author response

Use this after `sigmod-review-process` has ranked the comments. Do not use it to design a new paper.

No SIGMOD response length is stored. Read the current call. Do not add a system.

Instructions: https://2027.sigmod.org/calls_papers_sigmod_research.shtml

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new system in the response | Different paper | Delete it |
| Author names in the response | Anonymity break | Remove them |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `sigmod-reproducibility` or omit it |

## Output

```text
[SIGMOD response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
