---
name: isca-topic-selection
description: Use when deciding whether a paper belongs at ISCA rather than MICRO, HPCA, or ASPLOS. Tests the claim against what ISCA reviews. Does not audit the PDF or write a response.
---

# ISCA topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://iscaconf.org/isca2026/submit/guidelines.php

## The claim test

Write the contribution as a computer-architecture result. A design-automation paper belongs at DAC. A paper whose claim is the operating system belongs at SOSP or OSDI unless the architecture is the contribution.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| Appendix holds the only comparison, and the body is 11 pages without it | The result is outside the cap or the body is over | Put the comparison in the 11 and cut something else |
| References say et al. | The 2026 guidelines forbid it | List every author |
| A CAD flow is the contribution | DAC | ISCA reviews architecture |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| Appendix holds the only comparison, and the body is 11 pages without it | Reviewers have no ISCA question | Put the comparison in the 11 and cut something else |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `isca-submission` |

## Output

```text
[ISCA topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or ISCA>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether MICRO, HPCA, or ASPLOS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
