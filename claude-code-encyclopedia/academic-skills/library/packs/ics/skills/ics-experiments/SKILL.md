---
name: ics-experiments
description: Use when designing ICS measurements on cores, GPUs, nodes, or simulators. Connects each claim to a bound, controls noise, and sets application evidence. Does not store logs.
---

# ICS experiments

Use this to choose measurements that explain.

Call: https://dipsa-qub.github.io/ICS2026-webpage/call-for/call-for-papers.html

## Start with the ceiling

For every kernel draw the roof: peak floating point, measured bandwidth per level, network injection rate. Place baseline and yours on it. This single figure answers "is the baseline good?" and "how much is left?".

Hardware counters confirm the cause. If you claim fewer misses, count misses. If vectorization, count vector instructions. A speedup whose counters did not move has another cause.

## By claim

| Claim | Minimum | Watch for |
|---|---|---|
| Faster kernel | Size sweep through every cache level, two precisions if relevant | One lucky size, alignment |
| Faster application | Whole run, with the part you changed as a share | Amdahl ignored |
| Scales | Strong and weak, to the point it stops, with the reason | Starting from a poor single node |
| Better GPU code | Transfers included, two generations or vendors | CPU baseline with one thread |
| Better compiler | Full suite, code size, compile time, worst case | Cherry-picked loops |
| Better runtime | Overhead with no gain possible, and imbalance injected | Tuned chunk size only for yours |
| Better architecture | Validated simulator, area and power, sensitivity | Only the configuration that wins |
| Less energy | Meter named, idle included, time too | Race to idle forgotten |
| Better tool | Accuracy against truth, overhead, a bug or insight it found | Demo on your own code |

## Noise

Pin threads and memory. Fix frequency or report it. Take at least ten runs, show the median with an interval, and keep the outliers. On shared nodes alternate A and B. Report warm-up for JIT runtimes and first-touch effects. For multi-node, record placement, as different allocations can differ more than your gain.

## Tuning

Both sides get the same autotuner or search, and the same time. Report sensitivity: how bad is the default? A method that needs 200 evaluations per input is slower by 200 evaluations.

## Simulators

Version, configuration file, warm-up, region of interest and how it was chosen, validation against hardware. Changing a latency by 20% should not turn the ranking. If it does, say so.

## The losing regime

Find sizes, shapes, node counts, or sparsity where the baseline wins, and give a rule for choosing. This is often the most cited sentence of the paper.

## Output

```text
[ICS evidence] <claim> -> <measurement> -> <figure>
[Roof figure] baseline and ours placed
[Counters] <event> moved by <x>, explains <share> of gain
[Application share] <percent of run time>
[Noise] runs <n>, pinning, frequency, alternation
[Tuning] same budget: yes/no
[Loses when] <rule>
```

## Reverify each cycle

- The evaluation criteria in the call.
