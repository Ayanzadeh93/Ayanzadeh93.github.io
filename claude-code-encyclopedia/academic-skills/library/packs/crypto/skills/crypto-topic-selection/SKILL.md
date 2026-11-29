---
name: crypto-topic-selection
description: Use when deciding whether a paper belongs at CRYPTO rather than Eurocrypt, TCC, or CCS. Tests the claim against what CRYPTO reviews. Does not audit the PDF or write a response.
---

# CRYPTO topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://crypto.iacr.org/

## The claim test

Write the contribution as a cryptographic result: a definition, a construction, a proof, or an attack on a construction. A systems defense that does not make a cryptographic claim belongs at CCS or a security venue. An applied measurement belongs there too.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The paper builds a system around a known scheme and measures it | CCS, USENIX Security, or IEEE S&P | CRYPTO reviews the cryptography |
| The paper is a learning-theory bound | COLT | There is no cryptographic claim |
| The proof is an appendix and the body is motivation | Rewrite before you submit | Reviewers judge the argument they were given |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The paper builds a system around a known scheme and measures it | Reviewers have no CRYPTO question | CRYPTO reviews the cryptography |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `crypto-submission` |

## Output

```text
[CRYPTO topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or CRYPTO>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether Eurocrypt, TCC, or CCS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
