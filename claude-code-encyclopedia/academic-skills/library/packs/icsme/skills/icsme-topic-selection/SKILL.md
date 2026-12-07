---
name: icsme-topic-selection
description: Use when deciding whether a study or technique belongs in the ICSME research track, in another ICSME 2027 track, or at ICSE, ASE, SANER, MSR or ICPC. Tests for a maintenance or evolution claim. Does not draft.
---

# ICSME topic selection

ICSME 2027 is the 43rd International Conference on Software Maintenance and Evolution, held in Toronto from 7 to 11 September 2027. The research track asks for significant, unpublished results about software that already exists and keeps changing.

Call: https://conf.researchr.org/track/icsme-2027/icsme-2027-papers

## The change-over-time test

Write one sentence of the form "Someone who has to keep system S alive can now do A, or now knows K". S must be a system with a past: releases, issues, dependencies, users who would notice a regression. If the sentence works just as well for code written from scratch yesterday, the maintenance angle is decoration and a reviewer will see it.

Examples that pass, with invented numbers as illustrations:

- "Maintainers can find the 6 percent of dependency upgrades that will break a build before running it."
- "Self-admitted technical debt comments in these projects are removed mostly when the surrounding method is rewritten for another reason."
- "Developers migrating from one testing framework to another get a correct rewrite for most assertions and a flagged remainder."

Examples that do not pass yet:

- "Our model generates functions from docstrings with higher accuracy." No existing system, no change, no maintainer.
- "We surveyed 40 developers about their favourite editor." No maintenance task.

## Topic list on the call

The call lists, among others, change and defect management, clones and provenance, concept and feature location, continuous integration and deployment, comprehension, migration and renovation, refactoring, release engineering, reverse engineering, repository mining, regression testing and test selection, technical debt, source code analysis and manipulation, evolution of non-code artifacts, maintenance of AI-based applications, and large language models for maintenance and evolution tasks. It says the list is not closed. A topic on the list does not make a paper in scope by itself: the result still has to serve a stated software engineering goal, which the call requires in those terms.

## Which ICSME 2027 track

| You have | Track | Length read on 2026-12-07 | Authors visible |
|---|---|---|---|
| A complete study or technique with evaluation | Research | 10 pages plus 2 of references | No |
| An early result or a vision | Visions and Emerging Results | 5 pages plus 1 of references | No |
| A tool or a data showcase | Tool Demonstration and Data Showcase | 5 pages with everything | Yes |
| A dataset or benchmark as the contribution | Benchmark and Dataset | short 4, long 6 to 8, references included | Anonymity encouraged, not required |
| An industrial investigation or story | Industry | full 10 plus 2, short 3 to 5 plus 1 | Yes |
| A study design before data collection | Registered Reports, tied to EMSE | format not yet announced | See that track |
| A discussion piece | Posters | 4 pages with references | No |
| A recently accepted journal article | Journal First | talk proposal | Not applicable |

The research call says all its papers must be full papers. Do not shrink a thin study into the research track and hope; the Visions and Emerging Results track exists for that.

## Venues outside ICSME

| Weight of the work | Look also at (judgment) |
|---|---|
| Broad software engineering question | ICSE |
| Automated technique, maintenance as one use | ASE |
| Analysis and re-engineering | SANER |
| Repository data pipeline | MSR |
| How developers understand code | ICPC |

## Output

```text
[ICSME fit] research / other track (<which>) / other venue (<which>)
[Maintenance claim] <one sentence naming system, task, gain>
[Evidence in hand] <what exists now>
[Gap before 26 Feb] <the missing piece>
```

## Reverify each cycle

- Topic list, track list, per-track limits and anonymity.
