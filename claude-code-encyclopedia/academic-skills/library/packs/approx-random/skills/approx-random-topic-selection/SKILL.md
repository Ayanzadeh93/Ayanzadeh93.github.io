---
name: approx-random-topic-selection
description: Use when deciding whether a result goes to APPROX or to RANDOM, or fits better at CCC, SODA, ITCS, ICALP or a learning theory venue. Gives scope tests from the joint call. Does not draft or assess correctness.
---

# APPROX/RANDOM topic selection

APPROX and RANDOM meet together under one call. The 2026 edition (29th APPROX, 30th RANDOM) was held in person at Boston University from 19 to 21 August. RANDOM is about applications of randomness to computational and combinatorial problems. APPROX is about algorithmic and complexity questions behind efficient approximate solutions to hard problems.

Call: https://randomconference.com/wp-content/uploads/2026/04/approx_random_2026_cfp.pdf

No 2027 call was found when this was written, so read scope and rules below as the 2026 version.

## The two topic lists

| RANDOM lists | APPROX lists |
|---|---|
| randomized algorithms and complexity | approximation algorithms |
| pseudorandomness and derandomization | hardness of approximation |
| random combinatorial structures, random walks and Markov chains | small-space, sublinear-time and streaming algorithms |
| expanders and extractors | online algorithms |
| probabilistic proof systems | beyond worst-case analysis |
| random projections and embeddings | distributed and parallel approximation |
| error-correcting codes | embeddings and metric methods |
| average-case and smoothed analysis | mathematical programming and spectral methods |
| property testing, sublinear and local algorithms | combinatorial optimization |
| computational learning theory | algorithmic game theory and mechanism design |
| randomness in cryptography, privacy and quantum information | computational geometry, approximate learning |

Both lists say "including but not limited to".

## Choosing between the two

The overlaps are real: sublinear algorithms, embeddings and learning appear on both sides. Decide by what the reader must be expert in to judge the hard step.

| The hard step is | Send to |
|---|---|
| An approximation ratio, an LP or SDP rounding, an integrality gap | APPROX |
| A concentration or mixing argument, an extractor, a code, a tester | RANDOM |
| A streaming algorithm whose point is the ratio obtained | APPROX |
| A streaming lower bound via communication complexity or information theory | RANDOM is a reasonable choice |
| PCP-style soundness analysis | Either; ask whether the interest is the test or the inapproximability consequence |

Each conference has its own submission server, so the choice is made at upload. The call does not say that committees move papers between the two; do not count on it. The simultaneous submission rule names RANDOM/APPROX together with other conferences, and sending one paper to both servers is plainly unwise.

## Is it enough?

State the theorem and the best prior bound. Ask:

1. Is the improvement in a quantity people track: approximation factor, number of passes, query count, seed length, mixing time, rate or distance?
2. Is there a matching or near-matching lower bound, or a clear statement of the gap?
3. Is there one idea a reader could take to another problem?

An invented example that passes: a tester for a graph property using a polynomially smaller number of queries than previously known, with a lower bound showing the dependence on n cannot drop further by more than a logarithmic factor.

## Other venues

| If | Consider |
|---|---|
| The core is a complexity class separation or circuit bound | CCC |
| A broad algorithmic breakthrough | STOC, FOCS, SODA |
| A new model or conceptual agenda | ITCS |
| Statistical learning with sample complexity as the story | COLT |
| European spring deadline suits better | ICALP or ESA |

## Output

```text
[Conference] APPROX / RANDOM / neither
[Hard step] <what expertise judges it>
[Theorem] <statement> [Prior] <statement>
[Alternative] <venue, reason>
```

## Reverify each cycle

- Topic lists, co-location and whether the two still share a call.
