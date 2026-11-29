---
name: focs-topic-selection
description: Use when deciding whether a paper belongs at FOCS rather than STOC, SODA, or ICALP. Tests the claim against what FOCS reviews. Does not audit the PDF or write a response.
---

# FOCS topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://sanjeevkhanna.org/FOCS2026_CFP.html

## The claim test

Write the contribution as a result in theoretical computer science, aimed at a broad theory audience. A learning-theory paper whose only question is learnability belongs at COLT. A cryptography paper belongs at CRYPTO or Eurocrypt if that is the whole claim.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The idea appears first on page 15 | A reviewer who stops at the tenth page will not see it | Move the idea forward |
| A systems evaluation is the whole claim | SOSP, OSDI, or a venue for that system | FOCS reviews the theory |
| Two-column 10-point format used because another conference uses it | Wrong submission format for the 2026 call | Use 11-point single column and 1-inch margins |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The idea appears first on page 15 | Reviewers have no FOCS question | Move the idea forward |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `focs-submission` |

## Output

```text
[FOCS topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or FOCS>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether STOC, SODA, or ICALP is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
