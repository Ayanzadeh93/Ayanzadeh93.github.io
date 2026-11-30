---
name: middleware-topic-selection
description: Use when deciding whether distributed systems work fits Middleware and which of its three paper types it is. Tests the abstraction offered to someone above. Does not format.
---

# Middleware topic selection

Use this first. The type is printed on page 1 and decides the limit, the criteria, and whether a revision is possible.

Call: https://middleware-conf.github.io/2027/call-for-papers/

## Who stands above, and what do they no longer do?

Middleware sits between something and something. Draw the two. Then finish: "Because of this layer, people who build ___ no longer have to ___, at the cost of ___." Blank one is a class of programs, blank two a burden (placement, retries, ordering, consent, batching, migration), blank three measurable.

If no one stands above, it is an application. If nothing is hidden, it is a library. If nothing lies below that varies (networks, devices, clouds, accelerators, trust), one platform's feature is enough.

The 2027 topics include LLM serving and inference, agentic systems, quantum, GPU cluster management, serverless, confidential computing, local-first, cyber-physical, streaming, energy and carbon, plus abstractions, verification, and critical reviews of paradigms.

## Types

| | Research | Experimentation and deployment | Big ideas |
|---|---|---|---|
| Pages | 12 | 12 | 6 |
| Judged on | Significance, novelty, advance, evidence, clarity | Usefulness, impact, extent of experiments, lessons | Potential to open directions |
| Evidence | Sufficient | Extensive | Preliminary, but some |
| Revisable | Minor or major | Minor or major | **No** |

A well-built system without a new idea is the second. Do not decorate it with novelty, because lessons are what is weighed. A thrilling idea with a toy is the third, and has one chance.

## Cycles

| | Winter | Summer |
|---|---|---|
| Abstract | 27 Nov 2026, past when read | 28 May 2027 |
| Paper, firm | 4 Dec 2026 | 4 June 2027 |

Rejected papers are not eligible for a full year. Major revisions return to the following cycle.

## Neighbours

EuroSys, ATC, NSDI, SoCC for systems. ICDCS for distributed computing broadly. VLDB or SIGMOD if it is data. DSN for failures. DEBS for events. OOPSLA or ECOOP when the abstraction is linguistic. MLSys if only models use it. Middleware's own mark is the interface between heterogeneous things, and lessons from building it.

## Output

```text
[Middleware fit] research / experimentation and deployment / big ideas / elsewhere <venue>
[Above] <class of programs> · [Below] <what varies>
[No longer have to] <burden> · [Cost] <measured>
[Revisable] yes/no · [Cycle] winter / summer
[Why not EuroSys, ICDCS, SoCC] <sentence>
```

## Reverify each cycle

- Types, limits, criteria, and who may revise.
