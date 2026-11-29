---
name: ec-topic-selection
description: Use when deciding whether a paper belongs at EC rather than WINE, COLT, or AAAI. Tests the claim against what EC reviews. Does not audit the PDF or write a response.
---

# EC topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://ec26.sigecom.org/call-for-contributions-acm/papers/

## The claim test

Write the contribution as a claim that connects computation and economics: incentives, auctions, mechanism design, or a proved property of an algorithm. An empirical ML paper with no economic question belongs at an ML venue. A pure complexity paper belongs at STOC or FOCS.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The paper is a learning bound with no strategic agent | COLT | The economic question is missing |
| The paper is an empirical marketplace study with no model | A venue that reviews that study | EC's papers track expects the model or the proved property |
| You are writing a workshop abstract | The workshop's own call | The 18-page rule is for the papers track |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The paper is a learning bound with no strategic agent | Reviewers have no EC question | The economic question is missing |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `ec-submission` |

## Output

```text
[EC topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or EC>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether WINE, COLT, or AAAI is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
