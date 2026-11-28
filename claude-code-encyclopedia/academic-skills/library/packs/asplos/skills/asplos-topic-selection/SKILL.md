---
name: asplos-topic-selection
description: Use when deciding whether a paper belongs at ASPLOS rather than ISCA, OSDI, or PLDI. Tests the claim against what ASPLOS reviews. Does not audit the PDF or write a response.
---

# ASPLOS topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.asplos-conference.org/asplos2026/cfp/

## The claim test

Write the contribution as a claim that crosses architecture, languages, or operating systems. A microarchitecture-only result belongs at ISCA, MICRO, or HPCA. A compiler-only pass with no system result belongs at PLDI or CGO. A design-automation paper belongs at DAC.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is a new core or cache and the software is the benchmark | ISCA or MICRO | ASPLOS wants the hardware and software interaction |
| The claim is a proof about a language with no system | POPL or PLDI | The system evidence is missing |
| The claim is synthesis or place-and-route | DAC or ICCAD | That is design automation |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is a new core or cache and the software is the benchmark | Reviewers have no ASPLOS question | ASPLOS wants the hardware and software interaction |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `asplos-submission` |

## Output

```text
[ASPLOS topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or ASPLOS>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether ISCA, OSDI, or PLDI is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
