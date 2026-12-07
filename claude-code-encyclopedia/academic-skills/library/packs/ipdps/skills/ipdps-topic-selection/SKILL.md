---
name: ipdps-topic-selection
description: Use when judging whether parallel or distributed computing work suits IPDPS, which of its seven tracks to name, and whether it should instead be a workshop paper. Does not write the paper.
---

# IPDPS topic selection

IPDPS is the IEEE International Parallel and Distributed Processing Symposium. The 41st edition runs 1 to 5 June 2027 in Seattle. The call asks for novel and impactful research in high performance computing in parallel and distributed processing, and welcomes emerging technologies, work spanning several focus areas and new open-source artifacts.

Call: https://www.ipdps.org/ipdps2027/2027-call-for-papers.html

## Seven tracks and how to choose

| Primary track | The paper's weight is on | A sign you picked wrong |
|---|---|---|
| Algorithms | A parallel or distributed algorithm, including communication, synchronisation and resource management | The proof or complexity is absent and the figures are all about one code |
| Applications | Scaling a real application, with innovation that starts in the application area | The same trick would work unchanged for any loop |
| Architecture | Processors, memory, interconnects, storage hardware | No hardware model, simulator or device appears |
| Machine Learning and AI | ML innovation best judged by ML experts | The novelty is a scheduler that happens to run training jobs |
| Measurements, Modeling, and Experiments | What performance, energy, accuracy or resilience actually does | The contribution is a tool you did not evaluate in use |
| Programming Models, Compilers, and Runtime Systems | Languages, compilers, runtimes, middleware near the application | The change is in the kernel or driver |
| System Software | Software close to hardware: storage, scheduling, OS, accelerator support | Users would only notice through a new API |

The call draws the ML boundary explicitly: papers that apply core parallel computing to ML workloads, or applications that use existing ML tools, go to the domain tracks, not the ML/AI track. A primary track is required and a secondary one optional.

## Three tests before committing

1. **What is parallel about the insight?** If the idea would be the same on one sequential processor, the paper belongs elsewhere.
2. **What limits scaling today?** Name the term: latency, bandwidth, memory capacity, load imbalance, serial fraction, contention.
3. **Can ten pages hold the evidence?** Nothing can be added in an appendix at submission.

## Worked placement

A new sparse triangular solve with fewer synchronisation points goes to Algorithms if the contribution is the level-set reorganisation and its bound, and to Programming Models if it is a compiler pass that finds it. A study of why the same solve behaves differently on two GPU vendors is Measurements.

## Full paper or workshop

Workshops run on 1 June and the morning of 2 June, each with its own call and schedule, and their submission dates typically fall after main symposium notification. The call page for workshops describes them as a home for more preliminary, cutting-edge or practical work. A workshop paper blocks later submission of the same content here, since manuscripts must not have appeared at another conference, workshop or journal.

## arXiv

An arXiv version does not disqualify a paper. Authors need not compare with arXiv papers that have not formally appeared.

## Output

```text
[IPDPS fit] main / workshop / other venue
[Primary track] <one> · [Secondary] <one or none>
[Parallel insight] <one sentence>
[Scaling limit attacked] <term>
```

## Reverify each cycle

- Track names and boundaries, dual-submission and arXiv wording.
