---
name: msr-topic-selection
description: Use when judging whether a repository-data study, dataset or tool belongs at MSR and in which of its tracks, or fits ICSE, ICSME, SANER, EMSE or a data venue better. Does not write the paper.
---

# MSR topic selection

MSR describes itself as a conference for data science, machine learning and AI in software engineering, where software data plays a central role. The 2027 edition is the 24th, in Dublin beside ICSE.

Call: https://2027.msrconf.org/track/msr-2027-technical-papers

## Three shapes the technical call names

1. Existing data science or AI techniques applied to understand practice, users or software behaviour.
2. New or existing techniques, validated empirically, that improve development or maintenance.
3. Cross-cutting concerns in engineering systems that contain data science or AI components.

The data may come from version control, trackers, review tools, app stores, mailing lists and chat, question sites, build servers, package registries or telemetry, alone or mixed with other sources.

## The central-role check

Delete the repository data from your study in your head. If the argument survives, for instance a controlled lab experiment that happens to take its code from GitHub, the data is decoration and another venue will read it more kindly. If nothing is left, you are in scope.

## Track chooser

| You have | Track | Pages (main + refs) | Status on 2026-12-07 |
|---|---|---|---|
| Completed research | Technical, full | 10 + 2 | closed, in review |
| Provocative idea, partial evidence | Technical, work in progress | 4 + 1 | closed |
| A dataset or tool others can reuse | Data and Tool Showcase | 4 + 1 | closed |
| Analysis of the GitSkills or SpecMine data | Mining Challenge | 4 + 1 | open: abstract 18 Dec |
| Study design not yet run | Registered Reports | 6 + 1 | closed for new reports |
| Industrial problem or practice | Industry, talk or poster abstract | 1 + 1 | open: 18 Dec |

## Dataset or study

The showcase call says it is not for empirical studies, for data collected by poorly documented or untrustworthy methods, or for artifacts that come from trivially running existing tools. If your most interesting sentence is a finding, write a study and release the data with it. If it is "others can now ask questions they could not", write a showcase paper.

## Neighbours

| Centre of gravity | Consider |
|---|---|
| A software engineering technique that barely depends on mined history | ICSE, FSE, ASE |
| Evolution and maintenance of particular systems | ICSME, SANER |
| Long study with several research methods | EMSE or TSE directly |
| A learning model judged on a benchmark alone | An ML or NLP venue |
| Developer cognition | ICPC |

## Borderline examples

**Predicting build failures with a transformer.** In scope. It will live or die on temporal splitting and on beating a simple heuristic such as "failed last time".

**Survey of maintainers about burnout.** In scope when joined with repository traces; survey alone sits at the edge.

**A new crawler.** Showcase track if reusable and documented; technical track only with a research question about collection itself, such as what sampling by stars distorts.

**A study of agent configuration files.** Check first whether the mining challenge datasets already cover them; if so, the challenge is the natural home.

## Output

```text
[MSR fit] central / decorative data
[Track] full / WIP / data-tool / challenge / registered / industry / next cycle
[Contribution type] understanding / improvement / engineering AI systems / resource
[Alternative] <venue and why>
```

## Reverify each cycle

- Track list, page limits, the mining challenge dataset, which tracks are open.
