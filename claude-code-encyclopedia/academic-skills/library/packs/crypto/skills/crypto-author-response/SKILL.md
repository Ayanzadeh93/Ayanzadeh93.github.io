---
name: crypto-author-response
description: Use when CRYPTO has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# CRYPTO author response

Use this after `crypto-review-process` has ranked the comments. Do not use it to design a new paper.

No CRYPTO response length is stored. Read the current call. Do not assume there is a rebuttal. A new construction in the response is a new paper.

Instructions: https://crypto.iacr.org/

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new scheme introduced in the response | Different paper | Delete it |
| A proof repair that weakens the theorem without saying so | The claim changed in secret | State the weaker claim |
| Names added against an anonymity rule | Anonymity break | Remove them |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `crypto-reproducibility` or omit it |

## Output

```text
[CRYPTO response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
