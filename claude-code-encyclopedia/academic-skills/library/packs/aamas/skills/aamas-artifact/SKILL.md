---
name: aamas-artifact
description: Use when preparing the public code, data, environment or technical appendix that an accepted AAMAS paper should cite, or an anonymous code bundle at review time. Does not claim any badge.
---

# AAMAS artifact

## What AAMAS asks, and what it does not

The pages read on 2026-12-07 describe no artifact evaluation committee and no badges for AAMAS 2027. Do not write "artifact evaluated" anywhere. What they do say is that readers of an accepted paper should have the same information reviewers had: make the suitably revised supplement openly available in archival form by publication and reference it in the camera-ready. Zenodo and GitHub are mentioned for code or data, arXiv for a technical appendix.

A GitHub repository alone can move or vanish. A practical reading of "archival" is a Zenodo release with a DOI that snapshots the repository, with the repository linked for later work. That reading is advice.

## What to release, by paper type

| Paper type | Core of the release |
|---|---|
| Multiagent reinforcement learning | environment code, training and evaluation scripts, partner pool, result files |
| LLM agent system | orchestration code, prompts, tool schemas, transcripts, replay script |
| Mechanism or game theory | solver, instance generators, seeds, scripts for plots |
| Agent-based simulation | model code, parameter files, calibration data or how to get it |
| Engineering platform | tagged source, build file, a scenario that runs |
| Robot team | controller code, simulation setup, hardware list, videos |
| Theory only | extended proofs as a preprint with a stable identifier |

## Minimum quality bar

1. A licence file. Without one, others cannot legally reuse the code.
2. A README that maps each table and figure to a command.
3. Pinned dependencies, or a container file.
4. A smoke test that finishes in a few minutes on a laptop.
5. A note on which results need special hardware or paid APIs.

```text
README.md
  claim map:  Table 2 -> make table2   (about 3 CPU hours)
              Figure 4 -> make fig4    (needs a GPU)
  quick check: make smoke              (under 5 minutes)
  not included: raw logs, reason
```

The timings shown are examples of what to record.

## Demonstration submissions are different

A demonstration paper is not double-blind and needs a video of at most 5 minutes, linked in the paper, preferably on page one. Its fourth page lists the space, power, screens and other setup needs. A student project adds a supervisor note at the end that does not count against the pages. If your system is the contribution, this track may be the better home for the running software.

## Output

```text
[Release] items <list>, withheld <list, reason>
[Archive] service <x>, identifier <x or pending>
[Smoke test] passes on clean machine yes / no
[Citation line] <sentence for the paper>
```

## Reverify each cycle

- Whether artifact evaluation has been introduced.
