---
name: colt-topic-selection
description: Use when deciding whether a paper belongs at COLT rather than STOC, NeurIPS, or ICML. Tests the claim against what COLT reviews. Does not audit the PDF or write a response.
---

# COLT topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://learningtheory.org/colt2026/cfp.html

## The claim test

Write the contribution as a theorem about learning. An empirical benchmark with no theorem belongs at ICML or NeurIPS. A vision system belongs at CVPR. Experiments may support the theory. They do not replace the proof.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The paper is a new architecture and a leaderboard | ICML, NeurIPS, or ICLR | COLT reviews the theory |
| The paper is a complexity result with no learning question | STOC or FOCS | Learning is the subject |
| The proof is an appendix and the main 12 pages are motivation | Rewrite | The 2026 call says the main body is what reviewers judge |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The paper is a new architecture and a leaderboard | Reviewers have no COLT question | COLT reviews the theory |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `colt-submission` |

## Output

```text
[COLT topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or COLT>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether STOC, NeurIPS, or ICML is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
