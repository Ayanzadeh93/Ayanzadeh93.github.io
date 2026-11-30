---
name: sigspatial-experiments
description: Use when designing SIGSPATIAL evaluation for queries, models, trajectories, networks, or geospatial AI. Sets spatial splits, skew, scale, and unit effects. Does not keep records.
---

# SIGSPATIAL experiments

Use this to design tests that space cannot fool.

Call: https://sigspatial2026.sigspatial.org/research-submission.html

## Splits

Neighbours resemble each other. A random split puts a test point between two training points and asks an easy question. Use, in increasing strictness:

1. Blocks larger than the range of autocorrelation. Compute the range and print it.
2. A buffer between blocks.
3. A whole region left out.
4. A whole city or country left out.
5. A later period in another place.

Report the strictest your claim needs. For forecasting split time first and space second.

## Queries and indexes

Distributions: uniform, real, clustered, adversarial. Selectivity from one result to one percent. Window, nearest neighbour, join, and the mixture a user would issue. Inserts and deletes, not only bulk load. Build time, size, memory, tail latency. For a learned index: retraining, drift, and a worst case. Compare with the best tuned library version, on one thread and all.

## Trajectories

Sampling interval varied. Noise injected and real. Map matching included in time and error. People split by person. Privacy: what can be recovered from the output.

## Road networks and movement

Time-dependent weights. Closed roads. Cities with a grid and cities without one. Errors by hour. A naive forecast (same time last week) in every table.

## Imagery and language models

Regions on other continents, seasons, sensors. Renamed and shifted places, coordinates against names, distances and directions in several units. Report refusal and confident error apart. Check whether benchmark answers are in gazetteers the model memorized.

## Units and scale

Run at two or three grid sizes and one irregular partition. If the conclusion changes, that is a finding: report it. Give errors in metres as well as percent.

## Experiment papers

Equal tuning, every method on every dataset, and one surprise explained down to a cause. A ranking with no cause is not insight. For benchmarks show that the new one separates methods the old one ties, and that the separation means something to a user. For experience papers give duration, users, incidents, and cost, including the thing that failed.

## Fairness across space

Rural against urban, rich against poor, data-dense against sparse. Averages are dominated by downtown.

## Output

```text
[SIGSPATIAL evidence] <claim> -> <test> -> <figure>
[Split level] <1-5>, autocorrelation range <m>, buffer <m>
[Distributions / cities] <list>
[Naive baseline] in every table: yes/no
[Grid sizes] <n>, conclusion stable: yes/no
[Units] metres and percent
[Worst place] <where>, shown
[Experiment paper] surprise explained by <cause>
```

## Reverify each cycle

- The definitions of experiment, benchmark, and experience papers.
