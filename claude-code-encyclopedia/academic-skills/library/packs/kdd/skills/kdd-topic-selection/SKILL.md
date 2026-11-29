---
name: kdd-topic-selection
description: Use when deciding whether a paper belongs at KDD rather than ICDM, WWW, or NeurIPS. Tests the claim against what KDD reviews. Does not audit the PDF or write a response.
---

# KDD topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://kdd2026.kdd.org/research-track-call-for-papers/

## The claim test

Write the contribution as a knowledge-discovery or data-mining result for the research track. An applied deployment story may belong on the applied data science track. Do not submit the same paper to both.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The same PDF sent to the applied data science track | The call treats that as a dual submission | Pick one track |
| The result starts on page 9 | Reviewers need not read it | Move it into the 8 |
| Change summary runs to two pages | A violation in the 2026 rule | Cut it to one page |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The same PDF sent to the applied data science track | Reviewers have no KDD question | Pick one track |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `kdd-submission` |

## Output

```text
[KDD topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or KDD>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether ICDM, WWW, or NeurIPS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
