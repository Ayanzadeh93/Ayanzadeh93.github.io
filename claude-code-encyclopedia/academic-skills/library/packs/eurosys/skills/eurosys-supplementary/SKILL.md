---
name: eurosys-supplementary
description: Use when fitting a EuroSys paper into 12 technical pages and deciding what goes to the separate optional file. Keeps the paper self-contained. Does not write content.
---

# EuroSys supplementary

Use this when the draft is 14 pages.

Call: https://2027.eurosys.org/cfp.html

## The rule

At most 12 pages of technical content, and as many more as needed for references. Supplementary material, such as proofs or additional results, may be uploaded as a **separate file**. The paper has to stand on its own, and reading the other file is optional for reviewers.

| Material | Goes |
|---|---|
| Anything a claim on page 1 needs | Paper |
| Proof of the main safety property | Paper: statement and idea. Separate file: full proof |
| Parameter sweeps that show no surprise | Separate file, one sentence in the paper |
| Configuration of baselines | Paper in two lines, file for the rest |
| Second platform that agrees | One sentence with the range, file for figures |
| An appendix after the references | Nowhere. Count it as technical content and move it |

The call does not mention appendices inside the PDF. Treat pages after the references that are not references as technical content.

## Format limits while cutting

Text and figures inside a 178 x 229 mm block on A4 or US letter. Two columns with at least 8 mm between. At least 10-point type on at least 12-point leading, **including figures and captions**. Pages numbered. Squeezing leading, gutter, or caption size to gain a page breaks an explicit rule. A default `acmart` `sigplan` body is 9 point unless the `10pt` option is set.

## Cut in this order

1. The paragraph that announces the sections.
2. Background that an operating systems course teaches.
3. Implementation as a list of languages and line counts.
4. The figure whose message is "same as before".
5. Interfaces shown as listings longer than the discussion of them.
6. Motivation experiments that repeat the main result at small scale.
7. Related work that is not compared by assumption.
8. The conclusion's second half.

## Keep to the end

Failure model. Baseline configuration. Crossing point. The isolation figure. The sentence that says when not to use this. A page with these and one workload fewer is stronger than the reverse.

## Tables instead of paragraphs

Three paragraphs that each describe a variant become a table with four rows. Two figures with the same axes become one with two panels and a shared caption. Both keep information and save space. Deleting information to keep space is the last resort.

## The separate file

Anonymous like the paper. First page: a table from paper sections to its sections. No new claims. No results that contradict the paper, which sounds obvious and happens when the file was made two weeks earlier.

## Output

```text
[EuroSys length] technical <n>/12 · after references: only references
[Block, gutter, type, leading] measured <values>
[Separate file] pages <n>, map on page 1, anonymous, no new claims
[Moved] <list, each with its sentence left in the paper>
[Kept] failure model, baselines, crossing point, isolation, when-not
[Reader test] someone judged the paper without the file: <missing>
```

## Reverify each cycle

- Page count, type size, and whether appendices are mentioned.
