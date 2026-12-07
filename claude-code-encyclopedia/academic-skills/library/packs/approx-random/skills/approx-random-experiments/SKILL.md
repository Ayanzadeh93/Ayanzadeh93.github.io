---
name: approx-random-experiments
description: Use when an APPROX/RANDOM paper includes simulations, computer-checked constants, numerically solved factor-revealing programs or empirical comparisons and you need to report them soundly. Does not substitute measurements for theorems.
---

# APPROX/RANDOM experiments

## What the call says

Nothing. The 2026 call and policy page read on 7 December 2026 give no rule on experiments. These conferences are theory venues, so numbers matter mainly when a theorem depends on them.

## Constants from numerical optimisation

Many approximation ratios, such as 0.7231 style constants from a rounding analysis or a factor-revealing linear program, rest on numerics. Such a constant is part of the theorem. Give:

1. The exact optimisation problem.
2. The reduction showing its value bounds the ratio, proved by hand.
3. A certificate, ideally a feasible dual solution with rational entries.
4. Rigorous bounds for any continuous variables: interval arithmetic or a grid argument with a proved Lipschitz error.

A solver's printed optimum is not a proof.

## A grid check done properly

Suppose you claim f(x) at least 0.62 on [0,1] and f has Lipschitz constant L. Evaluating on a grid of spacing h proves it if the grid minimum minus L h / 2 is at least 0.62. State L and prove it.

```python
def certify(f_lower, L, target, n):
    """f_lower(x) must return a rigorous lower bound on f(x)."""
    h = 1.0 / n
    worst = min(f_lower(i * h) for i in range(n + 1))
    slack = worst - L * h / 2
    print(f"grid min {worst:.8f}, certified {slack:.8f}")
    assert slack >= target, "not certified: refine n or lower the claim"
```

Floating point rounding must be inside `f_lower`, for instance by using an interval library and returning the lower endpoint.

## Simulations of random processes

For a claim about thresholds or mixing, a plot may help intuition. Label it as illustration. Report sizes, number of trials, seeds and confidence intervals. Do not extrapolate a phase transition from n = 10^4 and present it as supporting a theorem about the limit.

## Comparing algorithms in practice

If you add a practical comparison to an approximation paper, include the simple greedy or local search baseline. Report solution value against an LP bound, not only against other heuristics. State instance sources.

## Where to place it

Keep the ten pages for ideas. A computer-assisted lemma gets its statement and the shape of the certificate in front and its details afterwards. Mention in the front that the constant is computer assisted; a reader who discovers this on page 25 feels misled.

## AI assistance

APPROX/RANDOM follows the Dagstuhl statement: substantive use of generative AI, including analysing data or generating text, must be disclosed with type, purpose and human review, and authors keep full responsibility. If a model wrote search code that found your gadget, disclose it and verify the gadget independently.

Source: https://drops.dagstuhl.de/docs/gen-ai

## Output

```text
[Numbers used in proofs] <list>
[Certificate] <kind> [Rounding handled] yes/no
[Illustrations] labelled: yes/no
[Disclosure] needed: yes/no, location
```

## Reverify each cycle

- Any new rule on computer-assisted results or AI use.
