---
name: ase-author-response
description: Use when ASE has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# ASE author response

Use this after `ase-review-process` has ranked the comments. Do not use it to design a new paper.

No ASE response length is stored. Read the current instructions. Stay inside them. Do not add a new tool.

Instructions: https://conf.researchr.org/track/ase-2026/ase-2026-submission-instructions-and-policies

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new subject system in the response | New evidence for a new claim | Only defend the submitted claim |
| Identifying repository added to answer a reviewer | Anonymity break if the track is anonymous | Follow the year's rule for sharing artifacts |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `ase-reproducibility` or omit it |

## Output

```text
[ASE response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
