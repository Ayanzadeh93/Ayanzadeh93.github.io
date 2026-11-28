---
name: sp-topic-selection
description: Use when deciding whether a paper belongs at IEEE S&P rather than USENIX Security, CCS, or NDSS. Tests the claim against what IEEE S&P reviews. Does not audit the PDF or write a response.
---

# IEEE S&P topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.ieee-security.org/

## The claim test

Write the contribution as a security or privacy result. The pack id is sp. A cryptographic proof with no system belongs at CRYPTO or Eurocrypt. Do not reuse a USENIX Security page cap.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what USENIX Security reviews, not what IEEE S&P reviews | USENIX Security | Move it or rewrite the claim |
| A page cap copied from USENIX Security | You may format the wrong file | Open the IEEE S&P call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what USENIX Security reviews, not what IEEE S&P reviews | Reviewers have no IEEE S&P question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `sp-submission` |

## Output

```text
[IEEE S&P topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or IEEE S&P>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether USENIX Security, CCS, or NDSS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
