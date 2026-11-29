---
name: icalp-author-response
description: Use when ICALP has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# ICALP author response

Use this after `icalp-review-process` has ranked the comments. Do not use it to design a new paper.

No ICALP response length is stored. Read the current call. A new theorem is a new paper.

Instructions: https://icalppodcspaa2026.cs.rhul.ac.uk/icalp-cfp

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new theorem in the response | Different paper | Delete it |
| Names added to the response | Anonymity break | Remove them |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `icalp-reproducibility` or omit it |

## Output

```text
[ICALP response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
