---
name: icalp-topic-selection
description: Use when deciding whether a paper belongs at ICALP rather than STOC, FOCS, or SODA. Tests the claim against what ICALP reviews. Does not audit the PDF or write a response.
---

# ICALP topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://icalppodcspaa2026.cs.rhul.ac.uk/icalp-cfp

## The claim test

Write the contribution as a theoretical computer science result, and pick Track A or Track B before you write. The two tracks have different submission sites. A paper about a system belongs at a systems venue.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| Submitted to the wrong track's HotCRP | The paper is not in front of the right committee | Move it before the deadline |
| Author names on the title page | Breaks the 2026 title-page rule | Remove them |
| The contribution starts after page ten | Reviewers may not reach it | Move it |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| Submitted to the wrong track's HotCRP | Reviewers have no ICALP question | Move it before the deadline |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `icalp-submission` |

## Output

```text
[ICALP topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or ICALP>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether STOC, FOCS, or SODA is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
