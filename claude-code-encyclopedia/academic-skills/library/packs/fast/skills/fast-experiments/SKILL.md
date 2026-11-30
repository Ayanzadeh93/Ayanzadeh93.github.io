---
name: fast-experiments
description: Use when designing FAST evaluation on devices, file systems, caches, distributed stores, or production data. Covers steady state, aging, crashes, and tails. Does not file records.
---

# FAST experiments

Use this to choose runs that a storage person believes.

Call: https://www.usenix.org/conference/fast27/call-for-papers

## State before speed

| Layer | Reach this state first |
|---|---|
| Flash | Preconditioned: whole device written, then random overwrite until throughput is flat. Show the flat part |
| File system | Aged by a trace or tool to stated fullness and fragmentation. Report the metric |
| Cache | Warmed by the trace's own prefix, size as share of footprint |
| LSM or log | Enough data for all levels, with overwrites and deletes, compaction debt shown |
| Distributed store | Rebalanced, with one rebuild in history |
| Archive | Realistic retrieval pattern, not sequential |

A fresh device and empty file system measure the vendor's marketing.

## Choose by claim

**Latency.** Percentiles up to 99.9 with sample counts, at several loads, with background work running and without. Plot over time also, because compaction and garbage collection come in waves.

**Throughput.** Until a named resource saturates. Show CPU.

**Endurance.** Device-reported writes, not only host writes. Days enough for the counter to be meaningful.

**Space.** Including metadata and garbage, at the worst moment.

**Reliability.** Inject: power cut at chosen points, torn writes, latent errors, silent corruption, slow disk, lost node, wrong clock. Count data lost, data wrong, and time unavailable apart. A model needs rates with a source.

**Crash consistency.** Systematic exploration of crash states, not three pulls of the plug. Say what the checker can and cannot see.

**Caching.** Many traces from several sources, each shown. Object and byte miss ratios, and cost per request in CPU and metadata. Compare to simple strong policies.

**Dedup and compression.** Real corpora, with restore performance after many versions.

**Energy.** At the wall, with idle.

**Verification.** What is proved, trusted base, and cost to run.

## Interference

Two tenants. A scan beside point reads. Backup beside foreground. A rebuild during peak. Most production incidents live here, and most papers do not.

## Real hardware

For zoned, CXL, computational, or persistent media, say which part is real. An emulator needs validation against something. Give two models of device when the claim is about a class.

## Deployed systems

Scale, months, versions, number of incidents, before and after with the same measurement, and what else changed at that time. Preference goes to production data, by the call. One surprising distribution is better than ten averages.

## The losing workload

Every design has one. Find it, plot it, name the threshold.

## Output

```text
[FAST evidence] <claim> -> <state reached> -> <run> -> <figure>
[Steady state] shown for device <x>, aging metric <x>
[Percentile] <p> from <n> samples, over time plotted
[Faults] <list>, lost <x>, wrong <x>, unavailable <x>
[Interference] <pair>
[Real / emulated] <parts>
[Losing workload] <x>, threshold <x>
```

## Reverify each cycle

- What the call says a good paper shows, and topics that changed.
