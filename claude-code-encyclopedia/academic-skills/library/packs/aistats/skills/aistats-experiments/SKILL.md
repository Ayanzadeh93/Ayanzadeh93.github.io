---
name: aistats-experiments
description: Use when planning simulations and real-data studies for an AISTATS paper: checking predicted rates, coverage, calibration, baselines, replication counts and uncertainty. Does not execute experiments.
---

# AISTATS experiments

## Experiments serve the claim

In many AISTATS papers the experiments exist to show that the theory describes finite samples. Design them to be able to fail.

| Claim | Experiment that could refute it |
|---|---|
| Error decays like n^(-1/2) | log-log plot over several decades of n with the fitted slope |
| Intervals have nominal coverage | empirical coverage over many replications, plus width |
| Regret grows logarithmically | regret against log T, across gap sizes |
| Robust to contamination | error as contamination fraction rises past the theory's limit |
| Faster inference, same posterior | distance to a long-run reference sampler, at equal wall time |
| Works when assumptions fail | a deliberately violated design, reported even if bad |

## Simulation design

Write down the data-generating process completely, including dimension, correlation, noise law and signal strength. Vary the one quantity the theorem is about while holding the others fixed. Include at least one regime where the method should lose to something simpler, such as a small sample where a parametric baseline wins.

## Replication arithmetic

For a coverage estimate near 0.95, the Monte Carlo standard error is sqrt(0.95 x 0.05 / R). With R = 200 that is about 1.5 percentage points, too coarse to tell 93 from 95. With R = 2000 it is about 0.5. Report R and the error.

## Baselines

- The classical estimator for the same problem, not only recent neural ones.
- The oracle that knows the nuisance quantities, to show the price of estimating them.
- Equal tuning effort, with the selection rule stated. Never tune on the test set.

## Real data

Say why the dataset exhibits the structure your method assumes. Report split protocol, preprocessing and the variation across splits or seeds. One real example that is analysed carefully is worth more than a wide table of small differences.

## Intervals and tests

Show standard errors or intervals on every comparison and say which. For paired comparisons across the same splits, analyse differences. Avoid bolding a winner when intervals overlap heavily.

## Matching theory and plot

```python
import numpy as np
n = np.array([250, 500, 1000, 2000, 4000, 8000])
err = np.array([run(m, reps=500).mean() for m in n])  # your function
slope = np.polyfit(np.log(n), np.log(err), 1)[0]
print(f"fitted exponent {slope:.2f}, theory -0.50")
```

If the fitted exponent differs, find out why before submitting: pre-asymptotic behaviour, a constant that depends on n through a tuning rule, or a bug.

## The AI review will compare

Its stated scope includes inconsistencies between text, tables and figures, and mismatches between the described and reported setup. Generate tables from result files by script, and reread the setup paragraph against the code's configuration.

## Output

```text
[Claim -> test] <claim: experiment, could fail yes / no>
[Replications] R=<n>, Monte Carlo error <value>
[Classical baseline] present yes / no
[Assumption violation study] present yes / no
[Text-table mismatches] <list>
```

## Reverify each cycle

- Any experiment items added to the reproducibility checklist.
