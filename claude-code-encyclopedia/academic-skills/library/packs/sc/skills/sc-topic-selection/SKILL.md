---
name: sc-topic-selection
description: Use when deciding whether a result belongs in the SC27 technical papers, which of the ten areas fits it, or whether it should be a poster, a workshop paper or a Gordon Bell entry. Does not write.
---

# SC topic selection

SC27 meets in Denver from 14 to 19 November 2027. Its papers program takes work on high performance computing, networking, storage and analysis, and each paper names a primary area on the submission form. A secondary area is strongly encouraged.

Call: https://sc27.supercomputing.org/program/papers/

## The scale question, asked correctly

The call says small-scale studies, single-node ones included, are welcome as long as the paper clearly conveys the contribution to high performance computing. So the test is not how many nodes you used. It is whether a person who runs, programs or buys large systems would act differently after reading. A kernel that is twice as fast on one GPU qualifies if it sits inside a workload that runs on thousands of them and you can show where the time goes. A web service that happens to run on a cluster does not.

## The ten areas

| Area | Typical contribution | Watch for |
|---|---|---|
| Algorithms | Scalable general-purpose method, communication-avoiding or mixed-precision scheme | Needs more than one application |
| Applications | Parallel implementation of a demanding science or engineering code | Say what is reusable beyond the code |
| Architecture and Networks | Processor, interconnect, collective offload, testbed evaluation | State simulator or hardware honestly |
| Data Analytics, Visualization and Storage | Compression, parallel storage, in situ processing | The call says work done at scale is highly favored |
| HPC for Machine Learning | Training, inference and kernels that need ML-literate reviewers | HPC improving ML, not ML improving HPC |
| Performance Measurement, Modeling and Tools | Tracing, prediction, benchmarking, variability | A model needs a validation range |
| Post-Moore and Quantum Computing | Quantum compilation, neuromorphic, cryogenic | Connect to future systems |
| Programming Frameworks | Compilers, runtimes, communication libraries | Parallel and large-scale framing |
| State of the Practice | Operations, procurement, facility and benchmarking experience | Insight is required, novelty of research is not |
| System Software and Cloud | Scheduling, workflows, GPU sharing, fault tolerance | Shared-system behaviour |

The HPC for Machine Learning area states the boundary itself: a paper that uses machine learning to improve something belonging to another area should go to that other area. A learned job-runtime predictor for a scheduler belongs in system software.

## State of the Practice is a different contract

A centre report on two years of liquid cooling, or on what broke during a system acceptance, can be accepted without a new method. It cannot be accepted as a diary. Give numbers over a stated period, the decision each number changed, and what another site with a different budget or workload should copy and what it should not.

## Eligibility that rules work out

- Work already in a peer-reviewed venue is not eligible. Preprints on arXiv, institutional repositories and personal pages stay eligible.
- A workshop paper may return if substantially enhanced, which the call puts at 30 percent new material.
- A Gordon Bell Prize submission uses the nomination portal only (nominations close 15 April 2027) and cannot also be an SC27 technical paper.

## Other doors at the same conference

| You have | Better door |
|---|---|
| Late result, no full evaluation | Research Posters, closing 2 August 2027, after paper notification |
| Published work worth discussing | Research Posters accepts it if declared, without award eligibility |
| A record run on a full machine whose point is the science and scale | Gordon Bell nomination |
| Narrow topic with its own community | An SC workshop, each with its own call |

## Output

```text
[SC fit] paper / poster / workshop / Gordon Bell / elsewhere
[Primary area] <one of ten> · [Secondary] <one of ten or none>
[HPC consequence] <who changes what>
[Eligibility] new / workshop extension with <pct> new / blocked
```

## Reverify each cycle

- Area list and topic bullets, eligibility wording, Gordon Bell route.
