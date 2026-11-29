---
name: osdi-author-response
description: Use when OSDI has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# OSDI author response

Use this after `osdi-review-process` has ranked the comments. Do not use it to design a new paper.

No OSDI response length is stored from the pages used here. Read the current call before you assume a response exists. Do not add a new system.

Instructions: https://www.usenix.org/conference/osdi27/call-for-papers

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new system in the response | Different paper | Delete it |
| A link to a graph that is not in the PDF | The result is outside the paper | Put it in the page or drop it |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `osdi-reproducibility` or omit it |

## Output

```text
[OSDI response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
