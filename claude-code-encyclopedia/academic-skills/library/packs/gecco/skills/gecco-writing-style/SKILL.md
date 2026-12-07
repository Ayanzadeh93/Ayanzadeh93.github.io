---
name: gecco-writing-style
description: Use when writing GECCO prose about algorithms: state the mechanism, why it should work, what budget and what statistics show it, in 8 pages. Does not format.
---

# GECCO writing style

A GECCO reviewer reads many "new operator beats baselines" papers. The writing has to show why yours should work and where it should not.

## Opening

Name the difficulty in the landscape or representation: epistasis, deception, many objectives, expensive evaluations, noisy fitness, constraints. Then the mechanism that answers it. Metaphor names are not mechanisms. Describe what happens to solutions.

## Method

Give pseudocode complete enough to implement: initialisation, selection, variation with probabilities, replacement, termination. Define population size and every parameter with its value or tuning rule. Say what is new by marking lines.

## Hypotheses

Write two or three predictions the experiments can refute, for example "the gain disappears on separable problems". Then test them.

## Results sentences

- "Median error 3.1e-5 against 4.7e-4, 31 runs, p < 0.01 after Holm correction, A12 = 0.83."
- Not "significantly outperforms".

## Limits

One paragraph: dimensions, evaluation budgets and problem classes where the claim has not been shown or fails.

## AI assistance

The call asks that writing support by AI tools be mentioned in the acknowledgments with the tool and its use, and that AI use affecting the research be described in the methods. Generating whole passages, especially related work, is not allowed. Note that acknowledgments must not identify you in the submitted version.

## Before and after

Weak: "We propose a novel bio-inspired optimizer that balances exploration and exploitation."

Better: "On problems with overlapping blocks, uniform crossover breaks blocks that selection has assembled. We estimate the overlap from the population and exchange whole groups; the gain should vanish when blocks are disjoint, which we test."

The second can be wrong in a specific way. That is what makes it worth reading.

## Naming

Name the algorithm after what it does. A new animal or natural phenomenon as a name invites the reviewer to ask whether anything but vocabulary is new.

## Notation

Keep population size, offspring count, dimension, budget and generation index distinct and listed once. State whether "evaluations" or "generations" is the time axis and use it everywhere.

## Figures

Convergence plots with shared axes across subplots. Mark the budget used for tests. Give each line a direct label and a different dash pattern so the plot survives greyscale printing.

## Output

```text
[Difficulty] <x> · [Mechanism] <x>
[Predictions] <2-3>
[Pages] <n>/8 before references
[AI statements] methods <y/n>, acknowledgments <y/n>
```

## Reverify each cycle

- AI wording and page limit.
