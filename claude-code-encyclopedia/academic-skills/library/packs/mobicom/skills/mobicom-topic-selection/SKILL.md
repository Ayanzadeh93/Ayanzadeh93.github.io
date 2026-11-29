---
name: mobicom-topic-selection
description: Use when deciding whether a paper belongs at MobiCom rather than MobiSys, INFOCOM, or SenSys. Tests the claim against what MobiCom reviews. Does not audit the PDF or write a response.
---

# MobiCom topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.sigmobile.org/mobicom/

## The claim test

Write the contribution as a mobile-computing result: a device, a wireless system, or a measurement on real phones. A cloud-only system belongs at a cloud or OS venue.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what MobiSys reviews, not what MobiCom reviews | MobiSys | Move it or rewrite the claim |
| A page cap copied from MobiSys | You may format the wrong file | Open the MobiCom call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what MobiSys reviews, not what MobiCom reviews | Reviewers have no MobiCom question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `mobicom-submission` |

## Output

```text
[MobiCom topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or MobiCom>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether MobiSys, INFOCOM, or SenSys is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
