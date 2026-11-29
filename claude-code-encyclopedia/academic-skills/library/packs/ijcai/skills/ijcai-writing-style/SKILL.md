---
name: ijcai-writing-style
description: Use when revising sentences for a IJCAI reviewer. Puts the claim on the first page. Does not count pages or strip the author block.
---

# IJCAI writing style

Use this on prose. The page count belongs to `ijcai-submission`. Anonymity belongs there too.

Lead with the Artificial intelligence claim. Do not open with a history of the field. Do not leave another conference's template language in the introduction.

## What the first page has to do

A reviewer who stops at the first page should know the claim, the reason it is a IJCAI paper, and the result that supports it.

1. Sentence one is the claim, not the history of the field.
2. Sentence two says why this venue's reviewer is the right reader.
3. The result is a theorem, a table, or a named failure. It is not "we show improvements."
4. Cut any sentence that would still be true if you submitted the paper somewhere else unchanged.

Write the contribution as an AI result for the main track. The camera-ready table on proceedings.ijcai.org, for the cycle that page describes, allows 7 content pages plus 2 pages that contain only acknowledgements, ethical impact, ethics, contributions, or references, with up to 2 extra pages sold. That is a camera-ready table. The submission cap is not stored, because the 2026 call URL we opened was not the live call. Do not treat 7 as the submission cap until the call says so.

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
[IJCAI writing] yes/no
[Sentences with an unsourced number] <list or none>
[Cut] <what you removed>
```

## Reverify each cycle

- Whether this year's template fixes the abstract length.
- Whether a title-page rule changes what the first page may contain.
