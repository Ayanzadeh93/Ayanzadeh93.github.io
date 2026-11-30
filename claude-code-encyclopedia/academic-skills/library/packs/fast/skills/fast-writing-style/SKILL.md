---
name: fast-writing-style
description: Use when writing FAST prose: failure first, mechanism on the write and read paths, drawbacks in the open. Handles USENIX wording for anonymity. Does not check layout.
---

# FAST writing style

Use this on text.

Call: https://www.usenix.org/conference/fast27/call-for-papers

The committee values conciseness: the call says that if an idea fits in fewer pages than the limit, do so. A nine-page long paper that is complete beats twelve pages with two repeated.

## First page

1. One operation, on one device, with a number that should surprise: "A 4 KB overwrite to this file causes 1.2 MB of device writes after six months of use."
2. The path it takes, as a figure with four or five boxes and the cost at each.
3. The belief that designed this path, and why it was reasonable.
4. What has changed: device, size, workload, price.
5. Your idea, one sentence.
6. The result, and what it costs. Both in the abstract.

Replace the numbers with yours.

## Say it on both paths

Readers rebuild the system in their heads along the write path and the read path. Describe each step by step, then recovery. Three figures with the same boxes in the same places. If a feature touches only one path, say what happens on the other, since every storage gain is paid for somewhere.

## Precise storage words

| Word | Specify |
|---|---|
| Durable | After which call returns, surviving which failure |
| Consistent | Between which views, after which crash |
| Atomic | Which unit, on which device guarantee |
| Write amplification | Application to file system, or host to flash |
| Latency | Queue depth, percentile, with or without background work |
| Cache hit | Objects or bytes |
| Aged | By what, for how long, to what fullness |
| Persistent memory, CXL, zoned | Real part, emulator, or model |
| Petabyte scale | Data stored, or extrapolated |

## Drawbacks

A section or a paragraph in the introduction, with numbers: memory per terabyte, recovery time, worst workload, operational burden. The call asks for drawbacks in plain words. Hiding them leaves the reviewer to find them without your explanation.

## Deployed-system prose

Lessons are the contribution, so title the sections with them: "Compaction at night moved the problem to backups". After each: what we believed, what happened, evidence, what we do now. Anecdotes are allowed as evidence beside statistics. Company and product may be named. People may not.

## Anonymity in sentences

Earlier work as a third party's. Do not write "reference removed for blind review": the call forbids it. Names of your systems already published are cited, as anyone would.

The FAST '27 call has no section on generative AI. USENIX has conference policies, linked from the site. Read them, and open every reference.

## Output

```text
[FAST prose] <section>
[Opening operation] <op, device, number, cost per step>
[Paths] write <ok>, read <ok>, recovery <ok>, same boxes
[Words pinned] <word -> definition>
[Drawbacks] in introduction, numbers <n>
[Deployed lessons] <titles> / not deployed
[Third person] yes · [Length] <n> pages, could be <n>
```

## Reverify each cycle

- Whether an AI policy section appears in the new call.
