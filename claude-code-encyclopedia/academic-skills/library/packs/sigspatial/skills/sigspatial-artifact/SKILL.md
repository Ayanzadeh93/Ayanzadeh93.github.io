---
name: sigspatial-artifact
description: Use when releasing SIGSPATIAL code, data, or benchmarks. Covers map licences, trajectory privacy, and coordinate-safe packaging. The research call has no artifact evaluation. Does not tune methods.
---

# SIGSPATIAL artifact

Use this for the release. The 2026 research call describes no artifact evaluation and no badges. Review is single-blind, so a public repository under your names may be linked in the submission.

Call: https://sigspatial2026.sigspatial.org/research-submission.html

## Licences are the hard part

| Source | Typical duty | Consequence |
|---|---|---|
| OpenStreetMap | Attribution, share-alike for databases | Derived database under the same terms |
| National mapping agencies | Attribution, sometimes no redistribution | Script to download, not a copy |
| Commercial places or traffic | No caching, no derived datasets | Cannot release. Give a substitute |
| Satellite, open missions | Attribution | Release tile ids and dates |
| Satellite, commercial | No pixels | Release geometry and labels only, if allowed |
| Social media check-ins | Ids only, deletion | Hydration script |
| City open data | Varies | Keep a copy of the licence page |

Make a table in the repository. Combining layers combines duties: the strictest wins.

## Privacy of movement

Four points in time can single out a person. Before release: remove trip ends, coarsen time, cap the length, drop rare users and places, and test re-identification with an attacker's script. Report how much your result changes on the released version. If it changes the conclusion, release aggregate or synthetic data and say why.

Sensitive sites: shelters, clinics, nests, archaeological places, military. Remove them, or blur without a visible hole.

## Package

```text
README    one picture of the result, one command
data/     or scripts that fetch by date and bbox, with checksums and licences
layers.md the layer cards
folds/    polygons, buffers, ids
src/      with a lock file that pins geometry and projection libraries
run/      small area (minutes), one city (hours), full
out/      raw outputs behind each figure, styles for each map
```

The small area should be one that shows the property, a river or a one-way grid, not merely the smallest file. Use an open format with the coordinate system inside. A CSV of coordinates must say its order and system in the header.

Containers: geometry and projection libraries need their grids. Test a transformation with a known answer in the first second of the run, and stop if it is off.

## Benchmarks

An `[Experiment]` benchmark lives by its release: versioned tasks, a held-out region with a policy for who sees it, a script for scoring, a place for results, an owner. State what it must not be used to decide.

## Output

```text
[SIGSPATIAL release] code <licence> · data <licence table done>
[Not released] <layer -> script or substitute>
[Privacy] trip ends, coarsening, attack test: <result>, effect on conclusion <x>
[Small area] <place>, shows property, <min>
[Projection self-test] passes
[Benchmark] held-out policy, owner, scoring
[Archive] DOI <x>
```

## Reverify each cycle

- Whether the new edition adds reproducibility review or badges.
