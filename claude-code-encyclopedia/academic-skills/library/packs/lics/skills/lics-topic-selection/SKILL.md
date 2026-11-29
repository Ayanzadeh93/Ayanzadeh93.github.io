---
name: lics-topic-selection
description: Use when deciding whether a paper belongs at LICS rather than POPL, ICALP, or LICS's sister meetings. Tests the claim against what LICS reviews. Does not audit the PDF or write a response.
---

# LICS topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://lics.siglog.org/

## The claim test

Write the contribution as a logic-in-computer-science result. A programming-language system belongs at PLDI. A pure complexity paper may belong at STOC or FOCS.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what POPL reviews, not what LICS reviews | POPL | Move it or rewrite the claim |
| A page cap copied from POPL | You may format the wrong file | Open the LICS call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what POPL reviews, not what LICS reviews | Reviewers have no LICS question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `lics-submission` |

## Output

```text
[LICS topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or LICS>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether POPL, ICALP, or LICS's sister meetings is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
