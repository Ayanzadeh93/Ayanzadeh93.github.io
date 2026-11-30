---
name: hpdc-topic-selection
description: Use when deciding whether work fits HPDC and which of its two paper types it is. Tests the parallel and distributed link that HPDC screens on. Does not format the PDF.
---

# HPDC topic selection

Use this before drafting. Choose the type first, because it decides what reviewers grade and it is frozen at the deadline.

Read the current call before relying on anything here: https://hpdc.sci.utah.edu/2027/calls-cfp.html

## Regular, or tools, data, and operational experience

HPDC 2027 takes two kinds of paper.

| | Regular | Tools, Data, and Operational Experience |
|---|---|---|
| Subject | A research idea, implemented and evaluated | An open tool, a dataset or trace, or running a production system |
| Graded on | Novelty, scientific value, rigor of evaluation | Usefulness, maturity, adoption, likely impact |
| Novelty | Expected | Not required, but new insight or capability is |
| Release | Strongly encouraged | Expected whenever possible |

A quick sort: cross out your algorithm. If what remains still helps other groups (users, traces, two years of incident data), you have the second type. If nothing remains, you have the first. A tool with no users yet is usually a regular paper with a weak evaluation, not a tools paper.

## The connection test

The call says an AI paper must explain its connection to parallel and distributed computing, or it may be rejected in early screening. Apply the same test to every topic. Write three sentences:

1. Which resource is shared or distributed: nodes, accelerators, links, storage, or a scheduler's queue.
2. What goes wrong there that does not go wrong on one machine.
3. Which production workload feels it, and by how much.

If sentence 2 is empty, the work is about one node. "It trains a large model" is not a connection. "Gradient buckets straddle two fabrics and the slower one sets the step time" is.

## Neighbours

| Strongest part of the paper | Consider | Reason |
|---|---|---|
| A run at full machine scale | SC | The campaign is the result |
| Compiler, microarchitecture, or kernel speed on one node | ICS, PPoPP, CGO | Distribution is absent |
| A cloud service for general applications | EuroSys, NSDI, SoCC | High-end computing is not the reader |
| Scheduling theory with a simulator | JSSPP, IPDPS | No system was built |
| I/O stack internals | FAST, MSST | The parallel application is a driver |
| Model quality, with a cluster as the tool | An ML venue | The system is not the claim |

IPDPS, SC, and HPDC overlap. Separate them by evidence. HPDC readers want an implementation they can believe, measured under contention and failure, more than a record.

## Reasons to wait a year

- Results exist at one scale point only.
- The baseline is your own earlier system.
- The material is under a non-disclosure agreement. The call says such papers are not considered.
- The work is under review somewhere else.

## Output

```text
[HPDC fit] regular / tools-data-experience / elsewhere: <venue>
[Shared resource] <one>
[What breaks only when distributed] <sentence>
[Who feels it] <workload, measured size>
[Type evidence] novelty: <idea> | adoption: <users, releases>
[Blocker] <NDA, overlap, one scale point, none>
```

## Reverify each cycle

- The two type names and how each is graded.
- The sentence on AI papers and early screening.
- Scope, which in 2027 added translational impact and tools, data, and operations.
