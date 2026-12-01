---
name: ches-experiments
description: Use when designing CHES experiments: leakage assessment, attack success, faults, hardware cost, benchmarks, PUF and TRNG statistics, and formal tools, with several devices. Does not publish.
---

# CHES experiments

Use this against the sentence "it worked on our board".

Submission page: https://ches.iacr.org/2027/papersubmission.php

## Devices and keys

Profile on one, attack another. At least three devices, two batches, and say if you have fewer. Many random keys. Position and probe moved between sessions. Temperature noted. Report success over devices and keys as a distribution: the worst device is the interesting one.

## Leakage

- TVLA is a detection test. A pass is "no evidence with N traces at this order on this setup". Fixed versus random interleaved, threshold corrected for trace length, second order too.
- Report SNR, sampling, bandwidth, alignment, filtering. Positive control: switch off the masking randomness and see the leak with few traces. Without that the setup could be deaf.
- For masking: order, glitch and transition models, verified by which tool, on RTL or netlist or binary.

## Attacks

Success rate or guessing entropy against number of traces, with intervals over repetitions. Cost: equipment, hours with the device, compute for post-processing. Profiled: portability. Learning-based: separate sets by **device** and session, architecture search reported, simple template attack as baseline. Simulated leakage is labelled simulation in each figure.

## Faults

Map of parameters and success, repeatability, effect model observed versus assumed, damage, detection by existing sensors. What a legitimate glitch detector would have done.

## Hardware cost

Post place and route, several seeds, constraints given, tool version. LUT, FF, BRAM, DSP, frequency, cycles, latency, throughput, randomness bits per operation, power if claimed **measured**. ASIC: library, corner, with or without memories. Same protection for both sides.

## Software cost

Cycle counts from the target, median and quartiles over many runs, cache and frequency states, compiler and flags, code and stack size, randomness. Comparison code compiled by you with the same compiler, and theirs.

## Physical primitives

PUF: many devices, temperature and voltage corners, aging if claimed, reliability, uniqueness, entropy under a model, modelling attacks with the newest methods. TRNG: stochastic model, raw data before post-processing, restarts, attack on the oscillator.

## Formal tools

Property, model, trusted base, size of verified code, false positives, what it found in code by others, mutation of a correct program to see it fail.

## Output

```text
[CHES evidence] devices <n>, batches <n>, keys <n>, worst device <x>
[Positive control] leaks with <n> traces when <off>
[Order tested] <1, 2>, traces <n>, models <glitch, transition>
[Attack] success vs traces, repetitions <n>, portability
[Cost] seeds <n>, same protection, same compiler
[Simulated] labelled in <figures>
[Mutation] tool or test fails on <n of n> broken versions
```

## Reverify each cycle

- Nothing, apart from new topics in the call.
