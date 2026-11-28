---
name: hri-topic-selection
description: Use when deciding whether a paper belongs at HRI rather than CHI, IUI, or RO-MAN. Tests the claim against what HRI reviews. Does not audit the PDF or write a response.
---

# HRI topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://humanrobotinteraction.org/2026/full-papers/

## The claim test

Write the contribution as a human-robot interaction result: a study, a system, a design, or a method about people and robots. A robot-learning paper with no human question belongs at CoRL or ICRA. A general HCI study with no robot belongs at CHI.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The paper is a policy-learning result and the human is a caption | CoRL or ICRA | HRI reviews the interaction |
| The paper is a CHI study and the robot is a prop | CHI | The robot question is missing |
| Ninth content page, with the rest called an appendix | Desk reject under the 2026 rule | Cut to 8 content pages |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The paper is a policy-learning result and the human is a caption | Reviewers have no HRI question | HRI reviews the interaction |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `hri-submission` |

## Output

```text
[HRI topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or HRI>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether CHI, IUI, or RO-MAN is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
