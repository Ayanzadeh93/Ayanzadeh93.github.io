---
name: ase-writing-style
description: Use when revising sentences for an ASE reviewer. Puts the claim on the first page. Does not count pages or strip the author block.
---

# ASE writing style

Use this on prose. The page count belongs to `ase-submission`. Anonymity belongs there too.

Name the software task and the automation in the first page. Do not write a general ML introduction. The data-availability statement is after the conclusions, not a footnote.

## What the first page has to do

A reviewer who stops at the first page should know the claim, the reason it is an ASE paper, and the result that supports it.

1. Sentence one is the claim, not the history of the field.
2. Sentence two says why this venue's reviewer is the right reader.
3. The result is a theorem, a table, or a named failure. It is not "we show improvements."
4. Cut any sentence that would still be true if you submitted the paper somewhere else unchanged.

Write the contribution as automation of software engineering: analysis, design, testing, or maintenance. A general machine-learning paper that uses a code corpus as one dataset belongs at an ML venue. A requirements essay with no automation belongs at RE.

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
[ASE writing] yes/no
[Sentences with an unsourced number] <list or none>
[Cut] <what you removed>
```

## Reverify each cycle

- Whether this year's template fixes the abstract length.
- Whether a title-page rule changes what the first page may contain.
