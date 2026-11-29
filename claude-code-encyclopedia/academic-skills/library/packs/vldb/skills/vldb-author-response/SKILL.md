---
name: vldb-author-response
description: Use when VLDB has opened an author response or a revision. Stays inside the posted limit and does not add a new claim.
---

# VLDB author response

Use this after `vldb-review-process` has ranked the comments. Do not use it to design a new paper.

PVLDB review is a journal-style process. No rebuttal length is stored here. Read the current author guidelines. Do not add a system during a revision unless the reviews asked you to revise that paper.

Instructions: https://vldb.org/pvldb/volumes/19/submission

## What goes in

Lead with the comments that can change the decision. For each one: the reviewer, the evidence you already have, where it is in the paper, and the camera-ready edit you will actually make. A promise to run something later is not evidence.

Stay inside the posted length. If no length is posted, do not invent one. Stay anonymous when the paper was anonymous.

## Desk-reject and "not reviewed" risks

| Finding | Result | Fix |
|---|---|---|
| A new system added in revision that the reviews did not ask for | The paper changed | Remove it |
| Category tag removed so the paper looks like a regular paper | Wrong category | Put the tag back |
| A number with no run or no proof | Unsupported evidence | Use the ledger in `vldb-reproducibility` or omit it |

## Output

```text
[VLDB response] yes/no/no limit posted
[Answered] <ids>
[Left out] <ids>
[New claims] none
[Camera-ready edits promised] <list>
```

## Reverify each cycle

- Whether a response exists, and its deadline and timezone.
- The length, the template, and whether links are forbidden.
- Whether the main PDF may change during the window.
