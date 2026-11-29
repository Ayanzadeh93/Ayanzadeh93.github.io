---
name: ase-topic-selection
description: Use when deciding whether a paper belongs at ASE rather than ICSE, FSE, or ISSTA. Tests the claim against what ASE reviews. Does not audit the PDF or write a response.
---

# ASE topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://conf.researchr.org/track/ase-2026/ase-2026-submission-instructions-and-policies

## The claim test

Write the contribution as automation of software engineering: analysis, design, testing, or maintenance. A general machine-learning paper that uses a code corpus as one dataset belongs at an ML venue. A requirements essay with no automation belongs at RE.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is a new model and the software task is the benchmark | NeurIPS, ICML, or ICLR | ASE reviews the software engineering automation |
| The paper is a tool demo with no research question | The tools track, if this year has one | Research papers and tools do not share a length |
| The paper is new-and-emerging and short | The NIER track | The 2026 instructions give NIER a shorter camera-ready length |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is a new model and the software task is the benchmark | Reviewers have no ASE question | ASE reviews the software engineering automation |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `ase-submission` |

## Output

```text
[ASE topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or ASE>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether ICSE, FSE, or ISSTA is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
