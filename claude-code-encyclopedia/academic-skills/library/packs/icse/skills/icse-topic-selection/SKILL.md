---
name: icse-topic-selection
description: Use when deciding whether a paper belongs at ICSE rather than FSE, ASE, or ISSTA. Tests the claim against what ICSE reviews. Does not audit the PDF or write a response.
---

# ICSE topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://conf.researchr.org/track/icse-2026/icse-2026-research-track

## The claim test

Write the contribution as software engineering research. A general machine-learning paper that uses a code corpus as one table belongs at an ML venue. A journal-first or tool-demo track is not the research track.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| An ML leaderboard and the software task is incidental | NeurIPS, ICML, or ICLR | ICSE reviews software engineering |
| Eleventh page of main text, including an appendix | Over the 2026 submission cap | Cut. The extra page is only after acceptance |
| arXiv footer says submitted to ICSE 2026 | Breaks the stored anonymity note | Remove that line from the preprint |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| An ML leaderboard and the software task is incidental | Reviewers have no ICSE question | ICSE reviews software engineering |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `icse-submission` |

## Output

```text
[ICSE topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or ICSE>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether FSE, ASE, or ISSTA is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
