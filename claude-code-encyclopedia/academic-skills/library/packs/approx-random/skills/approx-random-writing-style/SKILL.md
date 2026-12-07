---
name: approx-random-writing-style
description: Use when writing the title page and the first ten pages of an APPROX/RANDOM submission so a broad theory and discrete mathematics reader gets the ideas, motivation and comparison. Gives structure and rewrites. Does not check layout.
---

# APPROX/RANDOM writing style

## The sentence of the call that shapes everything

The first ten pages after the title page should present the main technical and conceptual ideas, including motivation and a clear comparison with related work, and the submission should be accessible to a wide variety of researchers in theoretical computer science and discrete mathematics. References are not part of that comparison requirement. Anything further is read only if the committee chooses.

Call: https://randomconference.com/wp-content/uploads/2026/04/approx_random_2026_cfp.pdf

So the ten pages are an argument that must be complete in itself, not the first ten pages of a long paper that happen to stop.

## Title page

Title and an abstract of one to two paragraphs summarising the contributions. Paragraph one: problem, previous state, your bound. Paragraph two: the idea in plain language.

**Invented abstract.** "We study the maximum coverage problem in random-order streams under a matroid constraint. The best single-pass guarantee was 1/2. We obtain 0.53 using space polynomial in the rank.

Our algorithm runs a greedy on a prefix and uses its choices to define a potential that the rest of the stream must beat. The analysis rests on an exchange lemma for random prefixes that may apply to other constrained streaming problems."

## A ten-page plan

| Pages | Content |
|---|---|
| 1 to 2 | Problem, motivation, results as theorems |
| 3 to 4 | Comparison with prior work, table of bounds |
| 5 to 8 | Technical overview: obstacle, idea, how the pieces fit |
| 9 to 10 | The central lemma proved in full, or the cleanest special case |

This split is advice. The point is that a complete special case beats a general proof cut in half.

## Writing for the wide reader

- Define the approximation convention at first use: is 2 better or worse, is it a ratio above or below one?
- Say what "with high probability" means for you.
- Give a line of intuition before each use of a heavy tool: hypercontractivity, spectral independence, Lasserre rounding, list decoding. Name what it buys.
- Replace area slang with a definition or a picture.

## Overview technique that works

Warm-up, obstacle, fix. Solve the problem on a restricted instance (regular graphs, uniform weights, a product distribution) in half a page. Say exactly where it breaks in general. Introduce one new object that repairs it. Repeat at most once more.

## Randomness-specific care

State what randomness is used, how many bits if seed length matters, whether the success probability is over the algorithm or the input, and whether the adversary may adapt. In testing papers say one-sided or two-sided error, adaptive or not.

## Common defects

| Defect | Reader's reaction |
|---|---|
| Five pages of history before the result | Skims, misses the point |
| Theorem with five undefined parameters | Cannot judge strength |
| "We use standard techniques" for the key step | Assumes there is no key step |
| Main idea first appears on page 14 | Never reads it |

## Output

```text
[Title page] abstract paragraphs <n>
[Result visible by page] <n>
[Main idea ends by page] <n> (must be at most 10)
[Terms undefined at first use] <list>
[Cut or move] <sections>
```

## Reverify each cycle

- The ten-page wording and accessibility sentence.
