---
name: usenix-security-topic-selection
description: Use when deciding whether a paper belongs at USENIX Security rather than IEEE S&P, CCS, or NDSS. Tests the claim against what USENIX Security reviews. Does not audit the PDF or write a response.
---

# USENIX Security topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.usenix.org/

## The claim test

Write the contribution as a security result with an adversary. Open the current USENIX Security call for the page cap. OSDI's 12-page rule is a different USENIX conference. Do not reuse it.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what IEEE S&P reviews, not what USENIX Security reviews | IEEE S&P | Move it or rewrite the claim |
| A page cap copied from IEEE S&P | You may format the wrong file | Open the USENIX Security call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what IEEE S&P reviews, not what USENIX Security reviews | Reviewers have no USENIX Security question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `usenix-security-submission` |

## Output

```text
[USENIX Security topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or USENIX Security>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether IEEE S&P, CCS, or NDSS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
