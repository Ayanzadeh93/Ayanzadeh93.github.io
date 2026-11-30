---
name: ics-topic-selection
description: Use when deciding whether a performance paper fits ICS, the ACM International Conference on Supercomputing, rather than a neighbour. Tests the high-performance claim and picks a cycle. Does not edit the draft.
---

# ICS topic selection

Use this first, and check the conference before the fit. Other events are called ICS, including one on algae at ics2026.org. The page you want says ACM International Conference on Supercomputing.

2026 call, the newest found on 29 November 2026: https://dipsa-qub.github.io/ICS2026-webpage/call-for/call-for-papers.html

## Scope in one line

Architecture, software, and applications of high-performance systems of all scales, from chips to supercomputers. Judged on novelty, technical soundness, and potential impact on the field.

## The bottleneck test

Every ICS paper moves a bottleneck. Name it, and the resource it moves to:

```text
Time goes to <X> on <machine>, measured by <tool>.
We reduce X by <mechanism>.
The limit is now <Y>.
```

If you cannot fill the third line, the analysis is unfinished. If the first line has no machine, it is a methods paper for another venue. If the mechanism works on any laptop program equally, PLDI, CGO, or OOPSLA may be a better reader.

## Where each kind goes

| What is new | ICS likes | Also consider |
|---|---|---|
| Compiler or runtime for parallel machines | Yes, with applications | PPoPP, CGO, PACT |
| Core, cache, or memory design | Yes, with HPC workloads | ISCA, MICRO, HPCA |
| Accelerator kernels and libraries | Yes, with portability or insight | SC, IPDPS |
| Distributed services, scheduling at sites | Sometimes | HPDC, SC, Cluster |
| Numerical algorithm | If hardware shapes it | SISC, SC |
| Tool for measurement or modelling | Yes, named in the topics | ISPASS, SIGMETRICS |
| Emerging hardware: quantum, photonic, neuromorphic | Yes, named | Architecture venues |
| Machine learning at scale | If systems are the point | MLSys |
| Full-machine campaign | Less | SC |

## Cycles

Two in 2026. A paper cannot be submitted to both. Choose the first when the work is ready, since a rejection there ends ICS for the paper that year. There is no revision path between them on the page.

| | Abstract | Paper | Rebuttal | Decision |
|---|---|---|---|---|
| Cycle 1 | 9 Dec 2025 | 16 Dec 2025 | 10 to 12 Feb 2026 | 24 Feb 2026 |
| Cycle 2 | 2 Feb 2026 | 9 Feb 2026 | 24 to 26 Mar 2026 | 6 Apr 2026 |

Cycle 2 closes before cycle 1 authors hear back. You cannot wait and see.

## Output

```text
[ICS fit] yes / <venue>
[Bottleneck] <X> on <machine>, by <tool> -> now <Y>
[HPC reader] <who changes what>
[Cycle] 1 / 2, reason
[Page checked] says International Conference on Supercomputing: yes/no
```

## Reverify each cycle

- A 2027 call: none was found when this was read. Search the series page and the co-chairs' announcements.
