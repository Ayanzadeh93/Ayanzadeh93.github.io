---
name: eurosys-experiments
description: Use when designing or auditing a EuroSys evaluation: tuned baselines, mechanism evidence, end-to-end effect, limits, failure, and tail. Does not package artifacts.
---

# EuroSys experiments

Use this when the design is stable enough to lose.

Call: https://2027.eurosys.org/cfp.html

## One claim, one row

| Claim (page 1) | Could be false if | Experiment | Baseline | Where it should lose |
|---|---|---|---|---|

Every sentence of page 1 with a number needs a row. The last column decides if the evaluation is rigorous: an experiment with no expected loss is a demonstration.

## Four layers

**Mechanism.** Does the thing you describe happen? Show the counter: locks not taken, bytes not copied, messages saved, cache misses avoided. Speed alone is compatible with a different cause.

**Isolation.** Turn off each part. Start from the full system and remove one, and start from the baseline and add one. If the two orders disagree, there is an interaction to explain.

**End to end.** An application somebody else wrote, configured as they recommend.

**Limits.** Sweep the assumption until the advantage disappears, and continue. The crossing point is a result.

## Baselines that survive review

- The current release, not the one from the rival's paper, unless a reason is written.
- Settings from its documentation or authors, with the search budget equal to yours.
- The simplest alternative: more memory, a bigger machine, a batch size, turning off a feature. If it closes half the gap, say so.
- Ours with the new part disabled. It separates idea from engineering quality.

## Load and time

Latency under open-loop load, with the generator on other machines and shown not to be the bottleneck. Sweep past saturation. Report percentiles from raw samples with their number: a 99.99th percentile of 20,000 requests is two requests. Warm-up removed by a rule written in advance.

Repeat across process restarts and across days. On shared clouds interleave systems. Show spread for each plotted point, and say what the bars are.

## By area

| Area | Expected besides speed |
|---|---|
| Kernel and OS | Cost for programs that do not use it, side effects on others |
| Distributed | Slow node, partition, rolling restart, not only crash |
| Storage | Crash points injected, recovery time, device aging |
| ML systems | Output equal or quality measured, memory, cost per result |
| Security | Attack run before and after, overhead with it on throughout |
| Verification | Trusted base listed, proof effort, what is left unproved |
| Real time | Worst observed and method for the bound |
| Emerging hardware | What is measured, emulated, or simulated, marked in each figure |

## Experience papers

Quantitative analysis is a condition. Show the population, the period, missing data, and at least one alternative explanation with the data that rules it out. Before-and-after needs a control: another region, another service, a staged rollout.

## Numbers that a reviewer will recompute

Throughput times size against link bandwidth. Cores times frequency against cycles per operation. Memory per object times objects. Do this arithmetic for the headline figure and print it in the text. It catches the errors that reach page 1.

## Output

```text
[EuroSys evidence] claims <n>, with expected loss <n of n>
[Mechanism counters] <list> · [Both ablation orders] agree / explained
[Baselines] current release, tuned by <who>, simplest alternative <gap closed>
[Crossing point] <where advantage ends>
[Tail] percentile <p> from <n> samples, restarts <n>, days <n>
[Failure] <cases> · [Arithmetic] headline checked
```

## Reverify each cycle

- Whether the call adds demands for any area.
