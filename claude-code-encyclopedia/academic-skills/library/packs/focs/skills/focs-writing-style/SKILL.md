---
name: focs-writing-style
description: Use when revising sentences for a FOCS reviewer. Puts the claim on the first page. Does not count pages or strip the author block.
---

# FOCS writing style

Use this on prose. The page count belongs to `focs-submission`. Anonymity belongs there too.

Lead with the theorem and why a broad theory audience should care. Do not write only for the ten people who know the model.

## What the first page has to do

A reviewer who stops at the first page should know the claim, the reason it is a FOCS paper, and the result that supports it.

1. Sentence one is the claim, not the history of the field.
2. Sentence two says why this venue's reviewer is the right reader.
3. The result is a theorem, a table, or a named failure. It is not "we show improvements."
4. Cut any sentence that would still be true if you submitted the paper somewhere else unchanged.

Write the contribution as a result in theoretical computer science, aimed at a broad theory audience. A learning-theory paper whose only question is learnability belongs at COLT. A cryptography paper belongs at CRYPTO or Eurocrypt if that is the whole claim.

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
[FOCS writing] yes/no
[Sentences with an unsourced number] <list or none>
[Cut] <what you removed>
```

## Reverify each cycle

- Whether this year's template fixes the abstract length.
- Whether a title-page rule changes what the first page may contain.
