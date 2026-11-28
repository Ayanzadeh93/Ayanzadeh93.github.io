---
name: icdm-topic-selection
description: Use when deciding whether a paper belongs at ICDM rather than KDD, SDM, or WWW. Tests the claim against what ICDM reviews. Does not audit the PDF or write a response.
---

# ICDM topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.ieee.org/

## The claim test

Write the contribution as a data-mining result. Do not trust a third-party CFP blog for the page cap. IEEE ICDM has used a triple-blind process in past years. Confirm that on the official year page before you rely on it.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what KDD reviews, not what ICDM reviews | KDD | Move it or rewrite the claim |
| A page cap copied from KDD | You may format the wrong file | Open the ICDM call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what KDD reviews, not what ICDM reviews | Reviewers have no ICDM question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `icdm-submission` |

## Output

```text
[ICDM topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or ICDM>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether KDD, SDM, or WWW is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
