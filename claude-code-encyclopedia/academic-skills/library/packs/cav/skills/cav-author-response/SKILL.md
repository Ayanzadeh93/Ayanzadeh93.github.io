---
name: cav-author-response
description: Use when CAV has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# CAV author response

Use this after `cav-review-process` has ranked the comments. Do not use it to design a new paper.

CAV 2026 listed an author response from 30 March to 2 April 2026. No page cap for that response is stored. Confirm the year. Do not invent a one-page limit. Do not add a new algorithm.

Instructions: http://conferences.i-cav.org/2026/cfp/

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| Response adds a case study that changes the claim | New paper | Delete it |
| Names added to an anonymous regular-paper response | Anonymity break | Keep it anonymous |
| Tool-paper response stripped of the authors | That category is not anonymous | Follow the category |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `cav-reproducibility` or omit it |

## Output

```text
[CAV response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
