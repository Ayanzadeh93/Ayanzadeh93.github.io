---
name: esa-topic-selection
description: Use when deciding whether an algorithms result belongs at ESA and in which of Track A (theory), Track E (engineering and experiments) or Track S (simplicity), or at SODA, SEA, ALENEX, SOSA or ICALP instead. Gives track tests. Does not write.
---

# ESA topic selection

ESA, the European Symposium on Algorithms, asks for original algorithmic contributions to problems with theoretical or practical relevance. It is the core conference of ALGO, an annual meeting that also hosts specialised events such as IPEC, WABI, WAOA and ATMOS. ESA 2026 ran in L'Aquila inside ALGO, 31 August to 4 September.

Call: https://algo-conference.org/2026/esa/ · ALGO: https://algo-conference.org/2026/

The facts here come from the 2026 call. No 2027 call had been found on 7 December 2026, so confirm the track structure before planning around it.

## Three tracks, three different promises

| Track | The call asks for | The promise your paper makes |
|---|---|---|
| A | Strong emphasis on theoretical analysis of algorithms | A new bound, structure or hardness result, proved |
| E | Extensive experimental evaluation or original engineering of algorithms for practical use | This implementation or design is better in a measured, explained way |
| S | Proving or explaining results, possibly already known, in a particularly clear, simple or elegant way | After reading this, the result is easier to understand or teach |

A paper goes to exactly one track. The call forbids submitting to several ESA tracks at once.

## Track A test

Write the theorem and the previous best. Ask whether an algorithms researcher outside the sub-area would see why the improvement matters: a smaller exponent, a removed log factor on a basic problem, a first sublinear dynamic bound, a matching conditional lower bound.

## Track E test

Name the user of your code and the instances they have. Ask whether your experiments could have shown you wrong. A Track E paper needs a real competitor, instances that others can obtain and an explanation of why the speed or quality differs. A theoretical idea with a plot attached is a Track A paper with decoration.

## Track S test

Compare against the best existing presentation, not against the original 1980s paper if a textbook has since cleaned it up. Count what disappears: a data structure, a case analysis, a page of potential function. A shorter proof that hides the same machinery inside a cited black box is not simpler.

| Candidate | Track | Why |
|---|---|---|
| New randomized contraction giving a faster minimum cut variant | A | The bound is the point |
| Cache-aware layout making rank queries faster on real bit vectors | E | Measurement is the point |
| One-page analysis replacing a ten-page one for a known matching bound | S | Understanding is the point |
| Learned heuristic with no analysis and a small benchmark | None yet | Strengthen evidence before choosing |

## Scope

The 2026 topic list runs from algorithm engineering, approximation, online, streaming, parameterized and randomized algorithms through data structures, graph algorithms, computational geometry, scheduling, game theory, computational biology and finance, databases, distributed computing, mathematical programming, heuristics and quantum computing, among others. Being listed does not make a paper algorithmic: the contribution has to be about how to compute.

## Other homes

| If | Consider |
|---|---|
| The experimental side is the whole contribution and the calendar suits | SEA or ALENEX |
| The contribution is simplicity and the calendar suits | SOSA |
| A major bound, winter deadline preferred | SODA |
| Broad theory beyond algorithms | ICALP or STACS |
| Purely parameterized | IPEC, also part of ALGO |

## Output

```text
[ESA fit] strong / possible / elsewhere
[Track] A / E / S
[Promise] <one sentence the paper must keep>
[Comparator] <previous theorem, competing code, or existing proof>
[Alternative] <venue and reason>
```

## Reverify each cycle

- Tracks and their definitions, topic list, ALGO co-located events.
