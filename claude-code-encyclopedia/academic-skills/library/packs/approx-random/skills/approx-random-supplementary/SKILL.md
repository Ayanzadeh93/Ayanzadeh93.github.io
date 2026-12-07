---
name: approx-random-supplementary
description: Use when arranging material after page 10 of an APPROX/RANDOM submission: full proofs, appendices, restated theorems and what the committee may skip. Gives placement rules. Does not shrink your front section.
---

# APPROX/RANDOM supplementary

## There is no separate appendix rule

The format is simple: title page, then technical exposition, with no page limit. Material beyond the title page and the following ten pages is read at the committee's sole discretion. Whether you call it appendix, remaining sections or full proofs does not change that.

Call: https://randomconference.com/wp-content/uploads/2026/04/approx_random_2026_cfp.pdf

The pages read do not describe a separate supplementary upload, so keep everything in one PDF.

## Two architectures

**Continuous paper.** Introduction and overview in the first ten pages, then the sections proving everything in order. One file, natural numbering, no duplication.

**Front plus appendix.** A ten-page self-contained extended abstract, references, then appendices with proofs.

| Choose | When |
|---|---|
| Continuous | The overview can be written once and sections follow it |
| Front plus appendix | Proofs are long and the front needs its own presentation of one case |

## Where the boundary falls

Print pages 2 to 11 of the PDF (page 1 is the title page). That is what you can count on being read. Check that it contains:

- problem and motivation;
- theorems with all hypotheses;
- comparison with related work;
- the main technical and conceptual ideas.

If a theorem is first stated on the thirteenth sheet of the file, it may never be seen.

## Pointers

Each claim in the front should say where its proof is: "proved in Section 6". Restate theorems before proving them later, with the same numbers. The `thm-restate` package does this:

```latex
\usepackage{thm-restate}
\begin{restatable}{theorem}{mainthm}\label{thm:main}
Statement.
\end{restatable}
% later
\mainthm*
```

## What belongs after page ten

Concentration calculations, reductions' correctness details, generalisations to weighted or directed cases, extensions that follow the same pattern, certificate descriptions.

## What does not

The definition of the problem, the approximation notion, the key invariant, an honest statement of any restriction such as dense instances only or a promise on the input.

## References position

The call speaks of the first ten pages containing the comparison "not including the references". Whether you put the bibliography after the front or at the end is not specified. Putting it at the end of the file is common; wherever it goes, do not let reference pages eat your front allowance in your own planning.

## After acceptance

The published paper is in LIPIcs and may have its own limit given by the chairs. Material that does not fit goes to the online full version that authors are expected to provide.

## Output

```text
[Architecture] continuous / front plus appendix
[Front sheets] 2 to 11 contain: problem, theorems, comparison, ideas (<missing>)
[Unpointed claims] <list>
[Single PDF] yes
```

## Reverify each cycle

- Page reading rule and any new supplement option.
