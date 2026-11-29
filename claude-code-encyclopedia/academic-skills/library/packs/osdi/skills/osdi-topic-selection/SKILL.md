---
name: osdi-topic-selection
description: Use when deciding whether a paper belongs at OSDI rather than SOSP, ASPLOS, or NSDI. Tests the claim against what OSDI reviews. Does not audit the PDF or write a response.
---

# OSDI topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.usenix.org/conference/osdi27/call-for-papers

## The claim test

Write the contribution as an operating-systems or systems-implementation result. A hardware-only result belongs at ISCA, MICRO, or HPCA. A networking-only measurement may belong at SIGCOMM or NSDI.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| A 13th page of graphs | Rejected without review under the stored rule | Cut. References do not count. Graphs do |
| Text block wider than 7 by 9 inches | Rejected without review | Rebuild with the USENIX template |
| The claim is a new CPU | ISCA or MICRO | OSDI reviews the system |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| A 13th page of graphs | Reviewers have no OSDI question | Cut. References do not count. Graphs do |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `osdi-submission` |

## Output

```text
[OSDI topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or OSDI>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether SOSP, ASPLOS, or NSDI is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
