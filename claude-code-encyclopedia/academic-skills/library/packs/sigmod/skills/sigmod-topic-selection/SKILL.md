---
name: sigmod-topic-selection
description: Use when deciding whether a paper belongs at SIGMOD rather than VLDB, ICDE, or PODS. Tests the claim against what SIGMOD reviews. Does not audit the PDF or write a response.
---

# SIGMOD topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://2027.sigmod.org/calls_papers_sigmod_research.shtml

## The claim test

Write the contribution as a data-management result for the SIGMOD research track. A theory paper about a query language may belong at PODS. A warehouse operations story may belong on an industry track if this year has one.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| A pure complexity proof with no data-management question | PODS or a theory venue | SIGMOD research is the systems and data track |
| Page 13 of the submission, not counting references | Over the stored cap | Cut. The 13th page is camera-ready only |
| Appendix holds a second experiment section | The call says that will be ignored | Move it or delete it |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| A pure complexity proof with no data-management question | Reviewers have no SIGMOD question | SIGMOD research is the systems and data track |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `sigmod-submission` |

## Output

```text
[SIGMOD topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or SIGMOD>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether VLDB, ICDE, or PODS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
