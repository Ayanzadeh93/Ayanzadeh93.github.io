---
name: cvpr-writing-style
description: Use when revising CVPR prose and figures for a two-pass reader. Covers the teaser, claim-style titles, self-contained captions, and claims that stay inside the table. Does not check the PDF page count.
---

# CVPR writing style

Use this on the words and figures. Page count, anonymity, and the OpenReview form belong to `cvpr-submission`.

A CVPR reviewer often looks at the teaser, the main table, and the captions before the method section. Write for that pass first.

## What to put on the page

- The teaser states the claim without its caption. If the figure needs a paragraph, it is not a teaser.
- Section titles are claims. "Method" and "Experiments" are labels, not titles.
- Every caption names the comparison and the thing the reader should notice. A caption that only says "Qualitative results" is empty.
- The abstract has the claim, the evidence, and one limit. It does not open with a history of the field.
- A number in the prose matches a cell in a table. If it does not, delete the number.

Figures share the page budget with the text. In the CVPR 2026 snapshot the cap is 8 pages including figures and tables, with references outside that cap. Plan the teaser, one method figure, and one result table before writing more sections. Confirm the cap on https://cvpr.thecvf.com/Conferences/2026/AuthorGuidelines

## Desk-reject and review risks

Writing itself is rarely a desk reject. These are the failures this skill is responsible for.

| Finding | Result | Fix |
|---|---|---|
| Teaser is a network diagram with no visual result | The first pass learns nothing | Show the input, the output, and the difference |
| Caption depends on a section the reviewer has not read | The figure is skipped | Repeat the comparison and the metric in the caption |
| Prose claims a gain the table does not contain | Trust drops on the rest of the paper | Quote the cell or remove the sentence |
| Related-work or method text written to fill the page | The comparison gets squeezed | Cut text before shrinking a figure |

Over-length and a modified style file are submission failures, not writing-style notes. Do not fix them by editing margins.

## Output

```text
[CVPR writing] ready / revise
[Teaser claim] <what the figure shows without the caption>
[Claims not in a table] <list or none>
[Captions that only name the section] <list or none>
```

## Reverify each cycle

- The page cap and whether figures count toward it.
- Any required section order or checklist the current kit adds to the paper.
- The official style. Do not restyle captions to match another conference.
