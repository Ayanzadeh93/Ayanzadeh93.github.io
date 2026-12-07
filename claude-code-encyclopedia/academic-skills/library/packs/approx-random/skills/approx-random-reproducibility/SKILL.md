---
name: approx-random-reproducibility
description: Use when checking that APPROX/RANDOM proofs can be verified by others: completeness of the full version, parameter dependencies, probability bounds and union bounds. Gives an audit for randomized arguments. Does not certify correctness.
---

# APPROX/RANDOM reproducibility

## Verification is the reproduction

Readers reproduce a theory result by following it. Because the submission has no page limit, there is no space excuse for a missing proof: everything can be placed after page 10.

## Audit for randomized arguments

| Check | Typical error |
|---|---|
| Which randomness is each expectation over? | Mixing the algorithm's coins with the input distribution |
| Is independence actually present? | Chernoff applied to dependent indicators |
| Union bound over what, how many events? | Events chosen adaptively after sampling |
| Conditioning | Bounding a quantity after conditioning on success without paying for it |
| Failure probabilities | Constant failure per level, log n levels, no amplification |
| Limited independence | k-wise independence assumed where more is used |

Walk each probabilistic lemma with this table. Have a coauthor do it, not the writer.

## Audit for approximation arguments

- Is the algorithm polynomial in the encoding length, not only in the number of items when weights are large?
- Does rounding preserve every constraint, or only in expectation? If a constraint can be violated, is that reflected in the theorem as a bicriteria guarantee?
- Is the optimum compared with the LP value in the right direction for maximisation versus minimisation?
- Do guessed parameters have a polynomial number of options?

## Parameter order

List constants in the order chosen. Invented example: ε is given; δ = ε^2/100; the number of repetitions r = ⌈10 log(1/δ)⌉; then n large compared with r. Circular choices become visible.

## Small cases by computer

Estimate failure probabilities empirically on tiny parameters and compare with your bound. A measured rate above the proved bound means a bug.

```python
import random
def failure_rate(trial, runs=200_000, seed=1):
    rng = random.Random(seed)
    return sum(not trial(rng) for _ in range(runs)) / runs
```

Here `trial(rng)` runs your procedure once and returns whether it succeeded.

## The full version promise

The call says the committee expects authors of accepted papers to make a full version available online by the conference date. Treat that as part of the result: proofs complete, numbering consistent with the published paper, version history noting any corrected statement.

Source: https://randomconference.com/random-2026-home/random-2026-proceedings/

## What to keep privately

A lemma status file, certificate files and the scripts that made them, and a dated log of any AI tool assistance in finding or writing arguments.

## Output

```text
[Probabilistic lemmas audited] <n of m>
[Approximation checks] polytime / feasibility / direction
[Constant order] written: yes/no
[Full version] complete: yes/no, to be posted <where>
```

## Reverify each cycle

- The full version expectation and AI policy.
