---
name: asplos-author-response
description: Use when ASPLOS has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# ASPLOS author response

Use this after `asplos-review-process` has ranked the comments. Do not use it to design a new paper.

ASPLOS 2026 used a revision process, not a one-page rebuttal copied from another conference. A revision may use 13 pages. Read the current call before you write one. Do not add a new mechanism.

Instructions: https://www.asplos-conference.org/asplos2026/cfp/

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| Revision adds a contribution that was not reviewed | The paper changed | Address the requested points only |
| Revision still over 13 pages including figures | Over the stored revision cap | Cut |
| External link added to hold a new graph | The paper is no longer self-contained | Put the graph in the PDF |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `asplos-reproducibility` or omit it |

## Output

```text
[ASPLOS response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
