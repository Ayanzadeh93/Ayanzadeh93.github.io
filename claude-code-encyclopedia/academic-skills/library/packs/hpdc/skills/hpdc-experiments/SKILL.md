---
name: hpdc-experiments
description: Use when choosing and describing HPDC experiments so they hold without a rebuttal. Follows the setup items the call lists and adds what each claim needs. Does not log raw runs.
---

# HPDC experiments

Use this to design evidence. The call publishes its own checklist for experimental setup. It is a suggestion, and it is also the list a reviewer has open.

Call: https://hpdc.sci.utah.edu/2027/calls-cfp.html

## Evidence by claim

**Time to solution.** Whole application, strong scaling to where it stops, weak scaling with the work per node stated. Report efficiency at the largest count. A kernel alone supports only a sentence about the kernel.

**Throughput of a service or scheduler.** Say whether load is open or closed loop. An open loop shows queueing that a closed one hides. Sweep load past saturation.

**Tail latency.** Percentile, number of samples behind it, and the window. A 99.9th percentile from 2,000 requests rests on two points.

**Fault tolerance.** Cost with no fault, time to detect, time to recover, work lost, each with the fault named: process, node, link, storage, silent corruption. Kill real things.

**Scheduling.** Replay a published production trace and state any filtering. Add one week that your policy handles badly.

**I/O.** File system, stripe settings, whether caches were cold, and who else was using it. Repeat on different days, since shared storage has its own weather.

**Energy.** Instrument, sampling rate, and what is included: accelerator, node, switch, cooling. Runtime times rated power is not a measurement.

**Operational insight** (tools and experience type). Length of operation, size, incidents, and which data support each lesson.

## The call's setup items as questions

| Item | Answer it must give |
|---|---|
| Workloads and datasets | Why representative; version, commit, size; reason for any subset of a suite |
| Synthetic load | Why these parameters; where the generator is |
| Hardware | Processors, memory hierarchy, interconnect, node count, topology, partitioning, firmware, DVFS, throttling |
| Software | Kernel, compilers, MPI or NCCL or RDMA, accelerator stack, container, scheduler, flags, commits |
| Baselines | Why these, how tuned, with what budget; a reimplementation checked against a published number |
| Protocol | Warm-up, trials, seeds, averaging, outliers, deviation; the baseline of every speedup |
| Artifacts | Available, on acceptance, or restricted |

## Fair tuning

Give the rival the same search budget as yours, measured in runs. Publish both best configurations. If the rival's authors recommend settings, include those as another point. The most common fatal review here is "the baseline appears to be misconfigured", and you cannot reply to it.

## Interference

Shared systems vary. Interleave A and B runs rather than running all of A and then all of B. Record allocation shape: two jobs of 64 nodes can have very different routes. Report per-run points when there are fewer than ten.

## Before you stop

1. Which reviewer question would sink the paper, and which figure answers it.
2. Which claim has one machine behind it.
3. Where the design loses. Show it.

## Output

```text
[HPDC evidence] <claim> -> <experiment> -> <figure>
[Scale] <node counts>, efficiency at max <x>
[Baselines] <name, commit, search budget, check against published>
[Protocol] loop <open/closed>, trials <n>, interleaved <yes/no>
[Faults injected] <list or not claimed>
[Losing case] <figure>
[Setup items unanswered] <list>
```

## Reverify each cycle

- The setup suggestions, which can grow.
- Ethics guidance, if you describe an attack.
