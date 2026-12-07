---
name: stacs-topic-selection
description: Use when judging whether a theory result fits STACS, which of Track A or B should get it, or whether SODA, ICALP, MFCS, LICS or a journal is the better home. Gives fit tests and track rules. Does not draft the paper.
---

# STACS topic selection

STACS is the annual Symposium on Theoretical Aspects of Computer Science, held since 1984 and alternating between Germany and France. The 44th edition is in Göttingen from 8 to 12 March 2027. The series page describes it as dedicated to theoretical computer science in all its aspects, with proceedings in LIPIcs.

Call: https://events.gwdg.de/event/1460/overview · Series: https://stacs.irif.fr/

## Choose the track before the title

| Track | Listed on the 2027 event page |
|---|---|
| A: Algorithm design, data structures, complexity | approximation, online, distributed and parallel, parameterized and randomized algorithms; analysis of algorithms; data structure combinatorics; computational geometry; cryptography; algorithms for machine learning; algorithmic game theory; quantum algorithms; structural and parameterized complexity; randomness in computation |
| B: Automata, logic, semantics, theory of programming | automata; games and multi-agent systems; algebraic and categorical methods; models of computation; concurrency; timed systems; finite model theory; database theory; semantics; type systems; program analysis; specification and verification; rewriting and deduction; learning theory; logical aspects of computability and complexity |

The series page words Track B slightly differently and also names coding theory and computability there. If your paper is about codes, read both pages and consider asking the chairs. The call says the PCs may move a paper to the other track if they see fit, so a borderline choice is not fatal, but the first readers are still the ones you picked.

## The theorem test

STACS is a place for results with proofs. Before going further, write the main theorem as a reader would quote it: the object, the bound or decidability status, the model, and the assumption. If you cannot, the project is not ready. Then ask:

1. What was the best statement known before, and where is it written?
2. Is the gap you close one that someone has asked about, or one you created by defining a new variant?
3. Is there a technique another person could reuse?

A yes on the second clause of question 2 is allowed, but the paper then has to earn the variant with a motivation a non-specialist can follow. The call asks for exactly that kind of accessibility in the opening pages.

## Which Track A or B paper fails

| Symptom | Likely verdict |
|---|---|
| Experiments carry the claim and proofs are routine | Wrong venue: algorithm engineering tracks or SEA are built for this |
| A verification tool with a case study | CAV, TACAS or FM |
| A parameterized variant of a known problem with a textbook reduction | Hard to defend without a surprising dichotomy |
| A decidability proof with no complexity bound | Possible in B if the decidability was open; say who asked |
| A cryptographic construction judged by deployment | Cryptography venues will give better reviews |

## Worked example (invented)

A result says: reachability in a restricted class of vector addition systems is PSPACE-complete, closing a gap between PSPACE-hardness and EXPSPACE. That is a Track B paper: the object is a model of computation, the readers care about the logic and automata consequences. If instead the same paper's core is a new small-solution bound for integer programs, with reachability as one corollary, Track A readers may value the bound more. Decide from the lemma you are proudest of.

For 2027 some talks will also be invited to journals (TheoretiCS for both tracks, ACM TOCT for Track A, Logical Methods in Computer Science for Track B), with ordinary journal review.

## Output

```text
[STACS fit] strong / possible / elsewhere
[Main theorem] <one quotable sentence>
[Previously best] <statement, source>
[Track] A / B, because <lemma that matters>
[Alternative] <venue, reason>
```

## Reverify each cycle

- Track names and topic lists, which change between editions.
- Host site: each STACS has its own, linked from the series page.
