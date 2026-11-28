---
name: sigir-topic-selection
description: Use when deciding whether a paper belongs at SIGIR rather than WWW, WSDM, or KDD. Tests the claim against what SIGIR reviews. Does not audit the PDF or write a response.
---

# SIGIR topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://sigir.org/

## The claim test

Write the contribution as an information-retrieval result: a ranking method, a study of search, or a retrieval model. A general LLM paper belongs at an ML venue if retrieval is only one table.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what WWW reviews, not what SIGIR reviews | WWW | Move it or rewrite the claim |
| A page cap copied from WWW | You may format the wrong file | Open the SIGIR call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what WWW reviews, not what SIGIR reviews | Reviewers have no SIGIR question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `sigir-submission` |

## Output

```text
[SIGIR topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or SIGIR>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether WWW, WSDM, or KDD is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
