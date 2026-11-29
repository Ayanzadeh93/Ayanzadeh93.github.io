---
name: dac-topic-selection
description: Use when deciding whether a paper belongs at DAC rather than ICCAD, DATE, or ISCA. Tests the claim against what DAC reviews. Does not audit the PDF or write a response.
---

# DAC topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.dac.com/

## The claim test

Write the contribution as automation of hardware or electronic-system design: synthesis, verification, physical design, or a design method. A microarchitecture result belongs at ISCA, MICRO, or HPCA. A verification theory paper with no design flow belongs at CAV if that is the better fit.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is a new processor and the tool is how you measured it | ISCA, MICRO, or ASPLOS | DAC reviews the design automation |
| The claim is a formal proof about a model checker | CAV | Confirm CAV's category before you move |
| The paper is a designer-track abstract, not a research paper | The track DAC names for that | Do not use the research template for it |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is a new processor and the tool is how you measured it | Reviewers have no DAC question | DAC reviews the design automation |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `dac-submission` |

## Output

```text
[DAC topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or DAC>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether ICCAD, DATE, or ISCA is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.
