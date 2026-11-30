---
name: sigspatial-topic-selection
description: Use when deciding whether spatial work belongs at SIGSPATIAL and in which track: research, experiment, vision, applications, industrial, short, or demo. Tests what space contributes. Does not format.
---

# SIGSPATIAL topic selection

Use this before the abstract.

2026 call, the newest found on 29 November 2026: https://sigspatial2026.sigspatial.org/research-submission.html

## The shuffle test

Take your data and permute the locations among the records. Run the method, at least in your head.

- *Result unchanged.* Space does nothing. This is a data mining, database, or vision paper with a map in it.
- *Result worse, for a reason you can name* (distance decay, adjacency, topology, direction, scale, reachability, movement). That reason is the paper. Put it in the title or the first sentence.

For foundation models and language models, the call lists spatial reasoning, grounding, agents, evaluation, and hallucination control. The test becomes: does it know where, or does it know the name of where? Rename the places and see.

## Tracks (2026)

| Track | Pages | Title mark | Judged on |
|---|---|---|---|
| Research, regular | 10 + refs, 2 appendix | none | Theory, models, algorithms, systems |
| Research: experiment, benchmark, experience | 10 + refs, 2 appendix | `[Experiment]` | Insight from comparing, measuring, deploying |
| Applications | 10 + refs | `[Applications]` | Contribution in the context of the application |
| Vision | 4 | see its call | New agenda. Not bound by existing technology or data |
| Short or poster | 4 with refs | `[Experiment]` if that kind | Concise contribution |
| Industrial, demo | see calls | | |

Pages: [applications](https://sigspatial2026.sigspatial.org/applications-submission.html), [vision](https://sigspatial2026.sigspatial.org/vision-submission.html), [short](https://sigspatial2026.sigspatial.org/short-submission.html). Each says it is single-blind. Deadlines differ by a week or two between them.

An experience paper may have only academic authors: the call says so.

## Which kind of claim

| You found | Kind |
|---|---|
| A faster way to answer a spatial query | Regular, algorithm |
| A platform others can use | Regular, system |
| That five known methods fail on rural data | `[Experiment]` |
| A test that separates methods the old one could not | `[Experiment]`, benchmark |
| What went wrong in a city's deployment | `[Experiment]`, experience |
| A better flood map for an agency | Applications |
| That the field should ask something else | Vision |

## Elsewhere

GIScience and COSIT for geographic theory. SIGMOD and VLDB for storage engines. KDD for mining. CVPR and ISPRS for imagery. Transportation journals for traffic. SSTD and MDM for neighbouring communities. ACM TSAS when ten pages cannot hold it.

## Output

```text
[SIGSPATIAL fit] track <x>, title mark <x> / elsewhere <venue>
[Shuffle test] unchanged / worse because <spatial property>
[Rename test, for models] <result>
[Kind] algorithm / system / experiment / benchmark / experience / application / vision
[Short outcome acceptable] yes/no, agreed by authors
```

## Reverify each cycle

- Tracks, suffixes, and whether the new edition's call is out.
