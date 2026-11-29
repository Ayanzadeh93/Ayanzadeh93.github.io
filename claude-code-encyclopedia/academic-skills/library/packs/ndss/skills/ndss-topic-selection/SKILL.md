---
name: ndss-topic-selection
description: Use when deciding whether a paper belongs at NDSS rather than IEEE S&P, USENIX Security, or CCS. Tests the claim against what NDSS reviews. Does not audit the PDF or write a response.
---

# NDSS topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.ndss-symposium.org/

## The claim test

Write the contribution as a security result with an adversary, a defense, a measurement, or a proof. A cryptographic construction and its proof, with no system, belongs at CRYPTO or Eurocrypt.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what IEEE S&P reviews, not what NDSS reviews | IEEE S&P | Move it or rewrite the claim |
| A page cap copied from IEEE S&P | You may format the wrong file | Open the NDSS call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what IEEE S&P reviews, not what NDSS reviews | Reviewers have no NDSS question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `ndss-submission` |

## Output

```text
[NDSS topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or NDSS>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether IEEE S&P, USENIX Security, or CCS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
