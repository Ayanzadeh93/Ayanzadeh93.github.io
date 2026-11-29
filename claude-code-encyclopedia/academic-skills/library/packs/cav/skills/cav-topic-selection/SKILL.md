---
name: cav-topic-selection
description: Use when deciding whether a paper belongs at CAV rather than TACAS, PLDI, or FMCAD. Tests the claim against what CAV reviews. Does not audit the PDF or write a response.
---

# CAV topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: http://conferences.i-cav.org/2026/cfp/

## The claim test

Write the contribution as computer-aided verification of hardware or software. Pick the category before you write: regular paper, short tool paper, short application paper, or industrial report. They do not share a length or an anonymity rule.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The paper is a tool description and you anonymized it | Submit it as a tool paper | CAV 2026 tool papers are not anonymized and are 10 pages |
| The paper is a theorem with no algorithm and no system | A theory venue | CAV is computer-aided verification |
| The paper is a testing tool with no verification claim | ISSTA or ASE | The verification question is missing |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The paper is a tool description and you anonymized it | Reviewers have no CAV question | CAV 2026 tool papers are not anonymized and are 10 pages |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `cav-submission` |

## Output

```text
[CAV topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or CAV>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether TACAS, PLDI, or FMCAD is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
