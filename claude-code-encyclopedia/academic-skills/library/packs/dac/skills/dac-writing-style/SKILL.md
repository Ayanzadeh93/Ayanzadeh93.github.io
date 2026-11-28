---
name: dac-writing-style
description: Use when revising sentences for a DAC reviewer. Puts the claim on the first page. Does not count pages or strip the author block.
---

# DAC writing style

Use this on prose. The page count belongs to `dac-submission`. Anonymity belongs there too.

Lead with the design result and the metric. Do not open with a history of Moore's law. Name the benchmark in the abstract.

## What the first page has to do

A reviewer who stops at the first page should know the claim, the reason it is a DAC paper, and the result that supports it.

1. Sentence one is the claim, not the history of the field.
2. Sentence two says why this venue's reviewer is the right reader.
3. The result is a theorem, a table, or a named failure. It is not "we show improvements."
4. Cut any sentence that would still be true if you submitted the paper somewhere else unchanged.

Write the contribution as automation of hardware or electronic-system design: synthesis, verification, physical design, or a design method. A microarchitecture result belongs at ISCA, MICRO, or HPCA. A verification theory paper with no design flow belongs at CAV if that is the better fit.

A number in the prose needs a table, a theorem, or a stated source. Do not type it from memory.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The first page does not state the claim | Reviewers bid on the wrong paper | Move the claim up |
| The introduction is a survey | The contribution is invisible | Cut it to the one gap this paper fills |
| A number with no source in the paper | The sentence is not checkable | Point at the table, the theorem, or delete it |
| Another venue's stock opening left in | The paper looks rerouted | Rewrite the opening for this claim |

## Output

```text
[DAC writing] yes/no
[Sentences with an unsourced number] <list or none>
[Cut] <what you removed>
```

## Reverify each cycle

- Whether this year's template fixes the abstract length.
- Whether a title-page rule changes what the first page may contain.
