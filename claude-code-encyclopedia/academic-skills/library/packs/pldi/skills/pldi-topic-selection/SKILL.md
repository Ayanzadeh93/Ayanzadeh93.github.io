---
name: pldi-topic-selection
description: Use when deciding whether a paper belongs at PLDI rather than POPL, OOPSLA, or ASPLOS. Tests the claim against what PLDI reviews. Does not audit the PDF or write a response.
---

# PLDI topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://pldi27.sigplan.org/

## The claim test

Write the contribution as a programming-languages result about implementation: a compiler, a runtime, or a language tool. A pure semantics proof may belong at POPL. The PLDI 2027 research-track page was not opened for a page cap. Do not invent one.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what POPL reviews, not what PLDI reviews | POPL | Move it or rewrite the claim |
| A page cap copied from POPL | You may format the wrong file | Open the PLDI call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what POPL reviews, not what PLDI reviews | Reviewers have no PLDI question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `pldi-submission` |

## Output

```text
[PLDI topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or PLDI>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether POPL, OOPSLA, or ASPLOS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
