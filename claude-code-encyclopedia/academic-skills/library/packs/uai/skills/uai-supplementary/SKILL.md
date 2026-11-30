---
name: uai-supplementary
description: Use when dividing a UAI paper between 8 pages, unlimited references and appendices in the same PDF, and an optional ZIP. Does not write the proofs.
---

# UAI supplementary

Use this in February.

Instructions: https://www.auai.org/uai2026/submission_instructions

## The parts (2026)

| Part | Limit | Read by reviewers |
|---|---|---|
| Main | 8 pages | Primarily |
| References | unlimited, after main | |
| Appendices | unlimited, same PDF, start on a **new page** | May |
| PDF size | 15 MB | |
| ZIP (code, data) | 50 MB, uploaded apart | Not required |

The final version has 9 pages of content, plus the optional contributions and acknowledgements, outside the count. Overlength or violating the format: desk-rejected.

No layout tricks: the camera-ready page names `\vspace`, `\small`, `\pagebreak`, and packages that change margins, and excludes papers that use them. Do not begin with them in February.

## Eight pages that convince alone

| Pages | Content |
|---|---|
| 1 | Problem, example, claims table |
| ½ | Notation box and setting |
| 1 | Assumptions, each in words, with holds and fails |
| 2½ | Results with proof ideas |
| ½ | Algorithm and cost |
| 2 | Experiments: violated-assumption dial, main comparison |
| ½ | Related work by assumptions, limits |

## What goes after

Complete proofs, in order of the main part, each restating its statement. Extra lemmas. Derivations. Experimental protocol: everything needed. More figures. Elicitation. A table of contents for the appendix when it is above ten pages. Number statements consistently, so "Theorem 2" is the same everywhere.

Do not put a claim in the appendix alone. If it is a claim it has a row in the table.

## Cuts in the main part

1. The history of Bayesian thinking.
2. Standard definitions (d-separation, ELBO): one line and a citation.
3. A second algorithm.
4. Corollaries used nowhere.
5. Experiments that repeat world 1.
6. A related work paragraph for each paper. Use the table.

## ZIP

Code that makes each figure, anonymous. Small data. A README of ten lines. 50 MB is enough. Model checkpoints are not needed if training is fast. Remove `.git`, notebooks' metadata, and paths.

## Output

```text
[UAI space] main <n> of 8 · appendix from new page <n>, pages <n> · PDF <MB of 15>
[Alone convincing] claims supported in main part <n of n>
[Proof ideas] in main <n of n> · full proofs in order
[No tricks] vspace, small, pagebreak, geometry: none
[ZIP] <MB of 50>, anonymous, figures reproducible
```

## Reverify each cycle

- 8 and 9, sizes, and the new-page rule.
