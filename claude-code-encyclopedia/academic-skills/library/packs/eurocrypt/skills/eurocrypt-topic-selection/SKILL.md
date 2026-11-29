---
name: eurocrypt-topic-selection
description: Use when deciding whether a paper belongs at Eurocrypt rather than CRYPTO, TCC, or CCS. Tests the claim against what Eurocrypt reviews. Does not audit the PDF or write a response.
---

# Eurocrypt topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://eurocrypt.iacr.org/2026/callforpapers.php

## The claim test

Write the contribution as a cryptographic result: a definition, a construction, a proof, or an attack on a construction. Eurocrypt 2026 says a topic for any IACR area conference is a topic for Eurocrypt. A systems measurement with no cryptographic claim still belongs at a security venue.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| A systems paper with no cryptographic theorem | CCS or USENIX Security | Eurocrypt still expects the cryptographic claim |
| Body past 27 pages excluding references | Over the 2026 cap | Move detail to the marked supplement, not the theorem |
| llncs class modified to gain a page | Formatting violation | Rebuild from an unmodified class |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| A systems paper with no cryptographic theorem | Reviewers have no Eurocrypt question | Eurocrypt still expects the cryptographic claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `eurocrypt-submission` |

## Output

```text
[Eurocrypt topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or Eurocrypt>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether CRYPTO, TCC, or CCS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
