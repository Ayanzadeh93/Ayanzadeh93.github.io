---
name: aaai-author-response
description: Use when AAAI has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# AAAI author response

Use this after `aaai-review-process` has ranked the comments. Do not use it to design a new paper.

No AAAI response length is stored here. Open the current author-response instructions before you draft. Do not assume a one-page PDF. Stay anonymous. Do not add a contribution. Do not add an author.

Instructions: https://aaai.org/conference/aaai/aaai-27/submission-instructions/

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new method in the response | The response is a different paper | Delete it |
| A public code link the call forbids | Identity leak | Describe the result in the response text |
| An author added because a reviewer asked for one | The AAAI-27 rule forbids adding authors after submission | Do not add them |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `aaai-reproducibility` or omit it |

## Output

```text
[AAAI response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
