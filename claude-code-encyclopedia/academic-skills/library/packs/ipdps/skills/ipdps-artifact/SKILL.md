---
name: ipdps-artifact
description: Use when packaging IPDPS software or datasets for the AE appendix and the Best Open-Source Contribution award, after acceptance. Does not promise any badge or award.
---

# IPDPS artifact

## Two separate things

| Thing | Who | What it is |
|---|---|---|
| AD and AE appendices | Accepted papers with computational results (AD required, AE encouraged) | Description appended to the paper |
| Best Open-Source Contribution award | Accepted papers whose authors opt in | A dedicated tool and dataset committee evaluates; finalists and one winner |

For the award, a link on the submission system collects artifact details. Being a Best Paper finalist and an open-source finalist is possible at once.

The pages read on 2026-12-07 do not describe artifact badges for IPDPS 2027, a committee timetable for AE, or a time budget for running artifacts. Do not print a badge on the paper.

## AD versus AE

The repository guidance draws the line: the AD describes the computational artifacts, the AE shows how to execute them by example on a designated platform. Use the provided LaTeX template unchanged, remove its explanation and example text, and do not add author names or affiliations to it.

## What an open-source committee can use

This list is advice for the award, since no criteria were published on the pages read:

- A licence file and a statement for any bundled data.
- Install steps that work from a clean machine, with pinned versions.
- A five-minute example with expected output.
- The mapping from scripts to the paper's figures.
- Issue tracker or contact, and what you intend to maintain.
- An archived release with a persistent identifier.

## Minimal example script

```bash
#!/usr/bin/env bash
set -euo pipefail
command -v mpiexec >/dev/null || { echo "STOP: no MPI launcher found"; exit 1; }
[ -x ./build/demo ] || { echo "STOP: build first (./build.sh)"; exit 1; }
mpiexec -n 4 ./build/demo --input data/small.bin > out.txt
diff <(grep '^residual' out.txt | awk '{printf "%.4e\n",$2}') expected_residual.txt && echo PASS
```

The names are placeholders. The point is a pass or fail line, not a wall of timings.

## Datasets

Say how large, how obtained, under what terms. Offer a generator or a small sample if the full set cannot move. If it contains anything about people, get your institution's advice before release.

## Scale honestly

If the headline needed a thousand nodes, give a configuration that runs on a few and say which trend it preserves and which it cannot.

## Anonymity timing

All of this happens after acceptance, so the artifact may carry your names. During review, a public repository that matches your paper's tool name is a risk to double anonymity; consider using a placeholder name in the manuscript.

## Output

```text
[AD] drafted / pending · [AE] yes / no
[Open-source award] opt in / skip
[Release] licence <x>, identifier <x>
[Clean-machine test] pass / fail
```

## Reverify each cycle

- Award process, template repository, any badge programme.
