---
name: sigspatial-related-work
description: Use when comparing spatial methods across databases, GIScience, mining, and remote sensing for SIGSPATIAL. Makes extents, units, and splits comparable. Authors are visible. Does not run code.
---

# SIGSPATIAL related work

Use this for the section and the table.

Call: https://sigspatial2026.sigspatial.org/research-submission.html

## Four literatures

| Literature | Calls it | Looks at |
|---|---|---|
| Spatial databases | Query, index, join | Time, pages, memory |
| GIScience, geography | Autocorrelation, scale, error | Validity, theory |
| Mining and learning | Embedding, forecast, imputation | Error on a benchmark |
| Remote sensing, robotics | Registration, mapping, SLAM | Physical accuracy |

The same problem has been solved in two of these by people who do not read each other. Search in each vocabulary. A kriging baseline in a learning paper, or an R-tree in a vision paper, is often the strongest comparison and the missing one.

## A table that compares like with like

Columns: data (type, source, year), extent and count, sampling interval, coordinate handling, neighbourhood definition, split (random, spatial, temporal), metric with unit, hardware, code available. Mark "not stated" rather than guess. Two papers on "Chengdu taxi data" may use different weeks, boxes, and map matching, and have numbers that cannot meet.

Rerun what you can, on your split. If a method's published result came from a random split, its number will fall, and so will yours. Show both splits so that readers see the size of the effect.

## Place yourself on an axis

Useful axes: what is assumed about neighbours; what must be known in advance (network, regions, distribution); whether the answer is exact, bounded, or empirical; update cost; whether it needs training per city.

## Your own work

Name it. For an extension, the differences in a list: new problem, new guarantee, new data, new result. Submissions must be original and not under consideration elsewhere. For vision and short papers, ask whether a later full version is allowed, and cite properly.

## Conflicts that come from citing

The reviewers are those you cite. Their names go through your conflict list: advisors always, co-workers and co-authors for 24 months, arXiv papers included, collaborators without a paper too. Community papers with very many authors do not count by themselves.

## Citations produced by tools

The call's own example of what to disclose includes citations. Open each one. Map data, gazetteers, and software have preferred citations and version numbers: use them.

## Output

```text
[SIGSPATIAL literatures searched] db / giscience / mining / sensing: <queries>
[Table] rows <n>, "not stated" cells <n>
[Rerun on our split] <methods> · random vs spatial gap <x>
[Axis] <one>, our position
[Own work] difference list: <n items>
[References opened] <n of n>, data cited by version
```

## Reverify each cycle

- Originality rules of the track and the 24-month conflict window.
