---
name: vldb-topic-selection
description: Use when deciding whether a paper belongs at VLDB rather than SIGMOD, ICDE, or CIDR. Tests the claim against what VLDB reviews. Does not audit the PDF or write a response.
---

# VLDB topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://vldb.org/pvldb/volumes/19/submission

## The claim test

Write the contribution as a database result, and pick the PVLDB category before you format. Regular research and experiment-analysis-benchmark papers are 12 pages excluding references. Scalable data science papers are 8. Vision papers are 6. A paper that is really a SIGMOD submission should not also be in review at PVLDB.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| A vision paper formatted to 12 pages | Wrong category cap | Cut to 6 plus references, and put [Vision] in the title |
| Third PVLDB submission by the same author in one month | Over the stored monthly cap | Wait or drop one |
| Appendix after the references treated as free | It counts | Cut it or cut the body |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| A vision paper formatted to 12 pages | Reviewers have no VLDB question | Cut to 6 plus references, and put [Vision] in the title |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `vldb-submission` |

## Output

```text
[VLDB topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or VLDB>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether SIGMOD, ICDE, or CIDR is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
