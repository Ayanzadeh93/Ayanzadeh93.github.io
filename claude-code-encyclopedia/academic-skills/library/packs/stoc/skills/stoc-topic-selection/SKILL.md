---
name: stoc-topic-selection
description: Use when deciding whether a paper belongs at STOC rather than FOCS, SODA, or ICALP. Tests the claim against what STOC reviews. Does not audit the PDF or write a response.
---

# STOC topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://acm-stoc.org/

## The claim test

Write the contribution as a theory-of-computing result for a broad theory audience. FOCS 2026 has no page limit and a ten-page review window. Do not assume STOC matches it until the STOC call says so.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what FOCS reviews, not what STOC reviews | FOCS | Move it or rewrite the claim |
| A page cap copied from FOCS | You may format the wrong file | Open the STOC call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what FOCS reviews, not what STOC reviews | Reviewers have no STOC question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `stoc-submission` |

## Output

```text
[STOC topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or STOC>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether FOCS, SODA, or ICALP is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
