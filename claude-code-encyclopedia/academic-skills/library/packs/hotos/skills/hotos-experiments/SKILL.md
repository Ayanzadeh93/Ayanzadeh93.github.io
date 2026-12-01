---
name: hotos-experiments
description: Use when choosing the small evidence a HotOS position needs: one embarrassing measurement, an envelope calculation, a sketch that can be attacked. Does not build a system.
---

# HotOS experiments

Use this to stop evaluating in time.

Call: https://sigops.org/s/conferences/hotos/2027/cfp.html

## Evidence has three jobs here

1. Show that the crack is real.
2. Show that the approach is not impossible.
3. Make the argument concrete enough to be attacked.

Showing that it is better is **not** a job. That is the following paper, perhaps by others.

## Choosing one measurement

List the steps of the argument. Mark the one which a sceptic would doubt first. Measure that. Design it such that it could come out against you, and write down before running what you would then conclude.

| Step | Sceptic says | Measurement | If it goes against us |
|---|---|---|---|
| Crack | "rare in practice" | Trace, count | Position is dead, be glad |
| Premise changed | "still true" | Microbenchmark on current hardware | Find which hardware |
| Sketch possible | "would need x" | Prototype of only that part | Change the sketch |

## The envelope

Four lines, each with a source or a measurement:

```text
requests per server per second      4e5   (trace of Sec. 3)
bytes touched per request           2e3   (perf, Fig. 1)
memory bandwidth, two sockets       6e11  (vendor, measured 5.1e11)
=> ceiling 2.6e8 requests/s, three orders above need: memory is not the reason
```

Readers check the arithmetic. Let them. Use round numbers and state uncertainty by a factor: "within 3x".

## Experience

Population, period, how an incident was classified, what is missing. Three incidents told in detail with dates, plus counts for the rest. Permission of the organization, and text which does not identify it.

## Traces and others' data

Public traces age. Say from when, and whether the claim depends on it.

## Honest graphs

One, perhaps two. Axes from zero, conditions in the caption, readable in black and white and without magnification, since the call requires it. Error bars if it was repeated, and a sentence if not: "single run, for orientation".

## Not needed

Baselines tuned by experts, ablations, 99.99th percentiles, ten workloads, a name for the system. If you have them, submit to a conference.

## Output

```text
[HotOS evidence] jobs done: crack / possible / concrete
[Doubted first] step <n> · [Measured] <x>, against us would mean <x>: result <x>
[Envelope] lines <n>, sources <n>, within <factor>
[Graphs] <n of max 2>, b/w, no magnification
[Left for others] <list>
```

## Reverify each cycle

- Whether the call asks for evidence of any kind.
