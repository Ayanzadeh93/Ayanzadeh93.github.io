---
name: date-reproducibility
description: Use when recording EDA runs, technology files, seeds, and silicon or platform data behind DATE numbers. Deals with licensed tools and confidential kits. Does not release files.
---

# DATE reproducibility

Use this from the first run script. Most of what produced the numbers may not be shared: kits, tools, cells. What can be shared has to be complete.

Call: https://www.date-conference.com/call-for-papers

## What to record per run

```text
run | design + commit | library + version | node, corner | constraints hash | floorplan hash | tool + build | options file hash | seed | machine, threads | start, seconds, peak memory | exit | WNS, TNS, area, power, wirelength, DRC, vias | log path
```

Let the flow print a line in this format at its end, from the reports and not from memory.

```bash
printf '%s\t' "$(date -u +%FT%TZ)" "$DESIGN" "$(git rev-parse --short HEAD)" "$(sha256sum "$SDC" | cut -c1-12)" "$SEED" "$(hostname)" "$(nproc)" >> runs.tsv
printf '%s\n' "$(/usr/bin/time -f '%e s %M KB' true 2>&1)" >> runs.tsv     # replace `true` by the tool command
```

`/usr/bin/time -f` is GNU time. On other systems use what reports peak memory.

## Determinism

Multithreaded place and route differ between runs. Note which steps are deterministic at a fixed thread count. If seeds cannot be set, vary input order or a harmless constraint, and say that this is the variation reported.

## Confidential parts

List in three columns: shareable, describable, secret. Kit names and cell values may be under agreement. A relative number (normalized to the baseline) is often allowed when an absolute one is not. Ask early: the legal answer takes longer than the experiment. For readers without the kit, repeat the main experiment on an open one (open PDKs and open flows exist), even if small.

## Silicon and boards

Lot, die, package, voltage, temperature, instrument with calibration date, number of samples, yield of samples. Raw traces kept.

## Learned models

Datasets by design name, split file, seeds, framework, checkpoints, label generation scripts with time and licence hours. For language models: identifier, date, prompts, all outputs, including the discarded ones.

## Real-time

Task set generator with seed. Platform configuration registers. Long traces with the maximum observed and its position. Analysis tool with version.

## Figure rule

Each figure has one script that reads `runs.tsv`. Before the deadline, delete the figures and make them again. Trace the numbers in the abstract.

## Output

```text
[DATE record] runs <n>, failures kept <n>
[Flow writes its own line] yes/no
[Determinism] steps <list>, variation source <x>
[Confidential] shareable <n>, describable <n>, secret <n>, legal answer <date>
[Open repeat] kit <x>, main trend holds: yes/no
[Figures remade] <date>
```

## Reverify each cycle

- Licence terms of tools and kits for publication.
