---
name: sosp-topic-selection
description: Use when deciding whether a paper belongs at SOSP rather than OSDI, ASPLOS, or EuroSys. Tests the claim against what SOSP reviews. Does not audit the PDF or write a response.
---

# SOSP topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://sigops.org/

## The claim test

Write the contribution as an operating-systems result. OSDI's stored cap is 12 pages plus references for the 2027 call. Do not copy it onto SOSP. Open the SOSP call.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what OSDI reviews, not what SOSP reviews | OSDI | Move it or rewrite the claim |
| A page cap copied from OSDI | You may format the wrong file | Open the SOSP call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what OSDI reviews, not what SOSP reviews | Reviewers have no SOSP question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `sosp-submission` |

## Output

```text
[SOSP topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or SOSP>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether OSDI, ASPLOS, or EuroSys is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
