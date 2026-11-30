---
name: mmsys-reproducibility
description: Use when keeping track of clips, encodes, traces, players, and ratings behind MMSys results. Makes every plotted session traceable. Does not prepare the public package.
---

# MMSys reproducibility

Use this from the first encode. The artifact of multimedia work is mostly binaries, and binaries forget how they were made.

Call: https://2027.acmmmsys.org/research-track.html

## Clip card

```text
clip id | title, source URL | licence, permits: figures? redistribution? | resolution, fps, bit depth, colour, HDR
duration, cut points | sha256 source | sha256 cut | content notes: motion, grain, text, faces
```

Colour tags cause silent errors. Save the probe output.

## Encode card, written by the script

```bash
in=$1; out=$2; shift 2
{ echo "cmd: ffmpeg -i $in $* $out"; ffmpeg -hide_banner -version | head -3; sha256sum "$in"; date -u +%FT%TZ; uname -a; } > "$out.card"
/usr/bin/time -p ffmpeg -hide_banner -nostdin -i "$in" "$@" "$out" 2>> "$out.card"
sha256sum "$out" >> "$out.card"
ffprobe -v error -show_streams -show_format -of json "$out" > "$out.probe.json"
```

Keep the library versions of the encoder itself, as a front end's version says little. Multithreaded encoders can differ between runs. If bitexactness matters, fix thread count and say so.

## Session log

One line per event, from the player, with a monotonic clock: request, first byte, last byte, rung, buffer level, render start, stall start and end, frame drop, seek. Plus a header with player commit, configuration, trace id, clip id, seed, device, operating system, and the network emulator's settings. Compute metrics from logs afterward. A metric computed inside the player cannot be revised.

Check the emulator: run an empty session that measures the delivered rate against the trace, and store the plot.

## Ratings

Per person, per stimulus, per repetition: raw score, time, order, screen, checks passed. Codes instead of names. Store the rule for exclusion and the list it produced. Keep consent wording and which uses it allows.

## Models

Checkpoint hash, training set manifest, seed, hardware, library versions. For generated clips: prompt, model, seed, steps, and all outputs, including those not chosen.

## Tracing a figure

`figures.csv`: figure, script, session ids or encode ids, filter, date. Regenerate all before submission. For figures of frames store clip, time code, crop rectangle, and decode path, so that the same pixels can be produced again.

## For a revise and resubmit

In 26 days you may have to repeat everything under one changed condition. Tag the submission, keep the machine, and keep one untouched copy of the encodes.

## Output

```text
[MMSys record] clips <n>, licences complete <n>
[Encodes] <n>, cards <n>, thread count fixed: yes/no
[Sessions] <n>, emulator validated <date>
[Ratings] raw <n>, excluded by rule <n>
[AI use log] tool, version, task, check: <entries>
[Figures traceable] <n of n> · tag <submission tag>
```

## Reverify each cycle

- The AI policy, as the log above is what the methods section is written from.
