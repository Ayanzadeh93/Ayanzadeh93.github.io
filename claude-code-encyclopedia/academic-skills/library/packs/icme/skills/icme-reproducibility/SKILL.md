---
name: icme-reproducibility
description: Use when recording ICME experiments so numbers can be rebuilt: media preprocessing, codec versions, resampling, splits, seeds and model weights. Does not release anything.
---

# ICME reproducibility

Multimedia results change with details that papers rarely state. Record them while running.

## The record

| Item | Record |
|---|---|
| Decoding | Library and version, colour space, chroma format |
| Resizing | Kernel, size, order of crop and resize |
| Audio | Sample rate, resampler, loudness normalisation |
| Video | Frame sampling rule, fps, clip length |
| Codec | Encoder build, preset, rate control, GOP |
| Metrics | Implementation, version, colour channel measured |
| Data | Version, split file with hashes, items dropped and why |
| Training | Config file, seed, hardware, wall time |
| Models you call | Name, version string, date, prompt |

## One command per table

Keep a script that regenerates each table from saved predictions, and another that makes the predictions. When a number changes you can see which half changed.

## Rebuild test

A colleague takes the repository and reproduces one row on another machine. Fix what they had to ask.

## What goes in six pages

Only what changes the result: input resolution or sample rate, split, metric implementation, and hardware for timing. Put the rest in the supplement's appendix and point to it from the paper, since supplements must be referenced there.

## Licences

List the licence of each dataset and model. Clips with faces or voices may not be redistributable even inside a review supplement.

## Freeze the environment

```bash
{ date -u; uname -sm; python3 --version; pip freeze 2>/dev/null; ffmpeg -version 2>/dev/null | head -1; nvidia-smi --query-gpu=name,driver_version --format=csv,noheader 2>/dev/null; } > env.txt
find data -type f -print0 | sort -z | xargs -0 shasum -a 256 > data.sha256
wc -l env.txt data.sha256
```

Commit both with the config of each reported run. Check that `data.sha256` is not empty, which would mean the path is wrong.

## Nondeterminism

Hardware decoders and some GPU operations differ between machines. State the tolerance you observed when repeating a run rather than promising bit equality.

## Study data

Keep raw ratings, the stimulus list, the order each rater saw, exclusion rules written before looking at results, and the analysis script. A reviewer who doubts the study asks for exactly these.

## Output

```text
[Record] complete / missing <items>
[Rebuild] row <x> reproduced by <person>: yes/no
[In paper] <details>
[In supplement] <details>
```

## Reverify each cycle

- Supplement size and what it may contain.
