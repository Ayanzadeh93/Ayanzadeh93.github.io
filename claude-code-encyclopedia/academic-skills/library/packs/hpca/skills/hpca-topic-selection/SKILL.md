---
name: hpca-topic-selection
description: Use when deciding whether a paper belongs at HPCA rather than ISCA, MICRO, or ASPLOS. Tests the claim against what HPCA reviews. Does not audit the PDF or write a response.
---

# HPCA topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://conf.researchr.org/track/hpca-2027/hpca-2027-main-conference

## The claim test

Write the contribution as a computer-architecture result: a structure, a method, or a measurement of a machine. A design-automation flow belongs at DAC. A cross-layer language and OS result may belong at ASPLOS if the architecture is not the claim.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is a CAD algorithm | DAC or ICCAD | HPCA reviews architecture |
| The claim is a language runtime and the core is only the benchmark | ASPLOS or PLDI | The architecture question is missing |
| Twelve pages of body because last year's camera-ready allowed more | Over the 2027 submission cap stored here | Cut to 11, references excluded |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is a CAD algorithm | Reviewers have no HPCA question | HPCA reviews architecture |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `hpca-submission` |

## Output

```text
[HPCA topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or HPCA>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether ISCA, MICRO, or ASPLOS is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
