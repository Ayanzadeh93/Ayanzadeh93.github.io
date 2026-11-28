---
name: infocom-topic-selection
description: Use when deciding whether a paper belongs at INFOCOM rather than SIGCOMM, MobiCom, or NSDI. Tests the claim against what INFOCOM reviews. Does not audit the PDF or write a response.
---

# INFOCOM topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.ieee-infocom.org/

## The claim test

Write the contribution as a computer-communications result: a network system, a measurement, or a protocol. A wireless-MAC paper with no network claim may belong at MobiCom or MobiHoc. Confirm the year page.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what SIGCOMM reviews, not what INFOCOM reviews | SIGCOMM | Move it or rewrite the claim |
| A page cap copied from SIGCOMM | You may format the wrong file | Open the INFOCOM call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what SIGCOMM reviews, not what INFOCOM reviews | Reviewers have no INFOCOM question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `infocom-submission` |

## Output

```text
[INFOCOM topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or INFOCOM>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether SIGCOMM, MobiCom, or NSDI is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
