---
name: esa-experiments
description: Use when designing or auditing experiments for an ESA Track E paper or a Track A paper with an implementation: instances, baselines, measurement, variance, profiling and conclusions. Gives a protocol. Does not run your code.
---

# ESA experiments

## What Track E is for

The 2026 call sends to Track E papers that report extensive experimental evaluations or make original contributions to engineering algorithms for practical applications. The call page read gives no checklist for experiments, so the protocol below is good practice from algorithm engineering, not an ESA rule.

Call: https://algo-conference.org/2026/esa/

## Start from questions

Write them before running anything, for example:

1. Is the new layout faster than the best library for lookups on skewed keys?
2. Where does the advantage disappear as the universe grows?
3. How much of the gain comes from each of the two changes?

Each table or plot answers one of these. A figure that answers none is cut.

## Instances

| Source | Use | Risk |
|---|---|---|
| Public benchmark repositories | Comparability | Everyone has tuned to them |
| Real data from the application | Relevance | Licensing, size, access |
| Synthetic with a stated generator | Scaling and stress | May miss real structure |

Use at least two kinds. Publish generator, parameters and seeds. Say which instances you excluded and why, decided before seeing results.

## Baselines

Use the authors' code where it exists, compiled with the same compiler and flags. Tune your baseline with the care you gave your own method, or say that you did not. Compare against the simplest reasonable method too; a well-written textbook version often embarrasses everyone.

## Measurement

Report processor model, cache sizes, memory, operating system, compiler version and flags, threads, pinning. Repeat runs and report spread. Aggregate ratios across instances with a geometric mean, and show the distribution rather than only the mean.

```bash
OUT=results.csv; : > "$OUT"
for inst in instances/*; do
  for algo in ours baseline1 baseline2; do
    for rep in 1 2 3 4 5; do
      s=$( { /usr/bin/time -p timeout 3600 ./bin/$algo "$inst" >/dev/null; } 2>&1 | awk '/^real/{print $2}' )
      echo "$algo,$(basename "$inst"),$rep,${s:-FAIL}" >> "$OUT"
    done
  done
done
```

`timeout` is a GNU tool; on macOS install coreutils. For microsecond operations, time inside the program over large batches, not per process.

## Show where you lose

A performance profile (fraction of instances solved within a factor τ of the best) shows wins and losses together. Add a paragraph on the losing region and why.

## Quality-versus-time trade-offs

For heuristics and approximation, plot solution quality against running time. A method that is 5 percent better and 100 times slower is a different tool, not a better one.

## Ablation

Switch each engineering idea off alone. If the speedup comes from a faster allocator, say so, and give the baseline the same allocator.

## Theory beside practice

If you prove a bound and measure, plot measured operations against the predicted growth. State when the constants make the asymptotically better method lose on all practical sizes. That honesty is a result.

## Failure cases to avoid

| Mistake | Why reviewers object |
|---|---|
| Only small instances | Claims about scalability unsupported |
| Timeouts dropped from averages | Flatters the slower tail |
| One machine, hyperthreading noise ignored | Differences within noise |
| Preprocessing time omitted | Hides the real cost |

## Output

```text
[Questions] <numbered>
[Instances] <sources, count, size range>
[Baselines] <name, version, tuning>
[Measurement] <machine, reps, aggregation>
[Loses when] <condition>
[Supported claim] <sentence>
```

## Reverify each cycle

- Track E definition and any new experimental or artifact requirements.
