---
name: gecco-topic-selection
description: Use when choosing a GECCO track and category for evolutionary or metaheuristic work: full paper, poster-only, or another venue. Tests the search contribution and the track fit. Does not draft.
---

# GECCO topic selection

GECCO 2027 is in Krakow, 12 to 16 July 2027, in person only. Review is done per track, so the track you choose picks your reviewers.

Call: https://gecco-2027.sigevo.org/Call-for-Papers

## The search test

State in one sentence what your work teaches about search: representation, variation, selection, population dynamics, model building, or how to evaluate these. If the sentence is only "a genetic algorithm solves my scheduling problem better", a reviewer asks what carries over. Then either show that, or send the paper to the application's own venue.

## Choose the track

Open the current track list. Topics in the call include genetic algorithms, genetic programming, swarm methods, complex systems, combinatorial optimization and metaheuristics, evolutionary machine learning, multiobjective optimization, numerical optimization, neuroevolution, real-world applications, theory and hybrids.

Pick by what the reviewer must know to judge the work, not by what the title mentions. A neural architecture search that contributes a variation operator may belong to neuroevolution. One that contributes a benchmark protocol may not.

Track chairs may transfer a misplaced paper if both tracks agree and the editor in chief approves, or desk reject it. You are responsible for the choice.

## Choose the category

| State of the work | Category |
|---|---|
| Complete study with statistics and ablations | Full paper |
| Promising early result, one benchmark family | Poster-only, 4 pages |
| Already published in a journal | Check the Hot Off the Press call |

## Rivals

PPSN is smaller and alternates years. FOGA wants theory. The Evolutionary Computation journal and TEVC take longer studies. A machine learning venue suits work whose point is the learned model rather than the search.

## Three borderline cases

**An LLM that writes heuristics inside an evolutionary loop.** Fits if you study the search: what variation by a model does to diversity, how selection pressure interacts with it, and what it costs per evaluation. A demonstration that it found a good heuristic once is not a study.

**A neural network trained by evolution instead of gradients.** Fits neuroevolution if the setting has a reason: no gradient, discrete structure, many objectives. Compare with the gradient or reinforcement learning method a sceptic would use.

**A proof that a (1+1) EA solves a problem class in some expected time.** Fits the theory track. FOGA is the alternative when the interest is purely theoretical and a longer treatment helps.

## Questions to ask the author

- Which problem property makes your operator help, and can you switch that property off?
- Would a well tuned CMA-ES, local search or random restarts do as well? Have you run it?
- Which track chair's community will cite this?

## Output

```text
[GECCO fit] strong / weak / elsewhere
[Search lesson] <one sentence>
[Track] <name>, second choice <name>
[Category] full / poster-only
```

## Reverify each cycle

- Track list, categories, transfer rule.
