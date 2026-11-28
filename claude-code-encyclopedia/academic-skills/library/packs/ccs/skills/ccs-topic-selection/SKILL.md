---
name: ccs-topic-selection
description: Use when deciding whether a paper belongs at CCS rather than IEEE S&P, USENIX Security, or NDSS. Tests the claim against what CCS reviews. Does not audit the PDF or write a response.
---

# CCS topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.sigsac.org/

## The claim test

Write the contribution as a security or privacy claim with an adversary, a defense, a measurement of a real system, or a proof. A performance paper with no adversary belongs at a systems venue. A cryptographic construction and its proof belong at CRYPTO or Eurocrypt if that is the whole claim.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is a new cryptosystem and a reduction | CRYPTO or Eurocrypt | CCS is the wrong desk if there is no systems or usability question |
| The claim is a faster system and the threat model is one sentence | ASPLOS, OSDI, or SOSP | The security question is missing |
| The paper is a usable-security user study as the whole contribution | SOUPS, if that is the claim about people | Confirm SOUPS is the better fit before you move |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is a new cryptosystem and a reduction | Reviewers have no CCS question | CCS is the wrong desk if there is no systems or usability question |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `ccs-submission` |

## Output

```text
[CCS topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or CCS>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether IEEE S&P, USENIX Security, or NDSS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
