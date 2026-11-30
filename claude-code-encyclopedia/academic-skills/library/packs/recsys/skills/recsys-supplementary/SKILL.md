---
name: recsys-supplementary
description: Use when a RecSys paper is over its pages. Counts what the call counts, including appendices and acknowledgements, and decides what goes to the anonymous repository. Does not build that repository.
---

# RecSys supplementary

Use this for space.

Call: https://recsys.acm.org/recsys26/call/

## What counts (2026)

| Part | Long: 8 | Short: 4 |
|---|---|---|
| Text, figures, tables | counts | counts |
| Appendices | counts | counts (technical content) |
| Acknowledgements | counts | assume it counts |
| References | free | free |
| Auxiliary files | outside, need not be read | same |

Reproducibility papers: 8 pages with appendices, and at most 2 of references. Desk rejection examples in the policy include any other content after the maximum length, and any attempt to change format to get around the limit.

For Word authors using a single-column file at camera-ready the limits double. LaTeX: `\documentclass[sigconf,anonymous]{acmart}`, never `manuscript`.

## Decide by question

1. Does a reviewer need it to accept the main claim? Body.
2. Does a colleague need it to repeat? Repository, with a pointer.
3. Does a suspicious reader want to see it? One sentence with the number, and the file in the repository.
4. Does nobody ask? Delete.

## Space used badly in this field

- A formal definition of collaborative filtering.
- A table of dataset statistics with eleven columns.
- Ten opponents when five roles would do.
- Four metrics that always agree.
- Parameter sensitivity for parameters that do not matter. Say so in a line.
- A case study of one user's movies.
- Seven contributions in bullets.

## Space worth spending

- The pipeline's filter counts, small.
- Trial budget and ranges.
- The simple baselines' rows.
- Results for new users, items, and losing groups.
- Limits, and implications.
- The human-subjects statement.

## Four-page papers

One claim, one main figure, one robustness check, and a paragraph on why it matters. Related work in a third of a column, by assumption. If two pages of method remain after cutting, it is a long paper.

## References are not a hiding place

They are free, so some authors put text into notes. Avoid it. The proceedings chairs reserve the right to ask for fewer references and fewer self-citations.

## Output

```text
[RecSys space] track <x> · content <n> of <limit>, includes appendix and acknowledgements
[Template] sigconf, anonymous; no layout edits
[To repository] <item -> sentence kept>
[Deleted] <items>
[Kept] filters, budget, simple rows, losing groups, ethics: <yes each>
[After the limit] nothing but references
```

## Reverify each cycle

- What counts, since acknowledgements and appendices differ from sister venues.
