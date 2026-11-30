---
name: mmsys-related-work
description: Use when comparing MMSys work with streaming, coding, XR, and quality literature. Makes players, ladders, and traces comparable and cites blind. Does not select test clips.
---

# MMSys related work

Use this for comparison.

Call: https://2027.acmmmsys.org/research-track.html

## Why multimedia comparisons break

Two papers with the same algorithm name often have different players, segment lengths, ladders, buffer limits, traces, and QoE formulas. Any of them can change the order. So compare systems, not names:

| Field | Record for each |
|---|---|
| Player and commit | Reference player, simulator, production |
| Segment and chunk length | Seconds |
| Ladder | Rungs, encoder preset |
| Buffer | Maximum, start threshold |
| Traces | Set, filter, replay method |
| Objective | Formula with weights |
| Content | Titles, genre, frame rate |
| Implementation | Authors' code or yours |

Rerun the rivals in your setup. Tune each to your objective where it has parameters. A learned controller trained on another objective will look bad for that reason alone: retrain it or say so.

For coding: preset, rate control, GOP, threads, and the metric used for the curve. Speed and efficiency together. A slow encoder that saves 10% is a different product.

For volumetric and neural content: number of primitives, size, training time per scene, viewpoint set, render resolution, device.

## Where to look

MMSys, NOSSDAV, MMVE, ACM Multimedia, SIGCOMM, CoNEXT, NSDI, PCS, QoMEX, IEEE VR, ISMAR, TOMM, TMM. Also MPEG, DASH-IF, IETF MoQ and AVTCORE documents, plus engineering blogs of services. Standards often contain the mechanism a paper presents as new. Cite versions.

## Quality literature

If you use a metric, cite its validation and its range: content types, resolutions, distortions. Using a metric trained on compression to judge stalls, or generated frames, needs an argument.

## Blind self-reference

Research and special session papers are double-blind. Third person for your work. Datasets, players, and testbeds known to be yours are cited as anyone's. Demo, software, and dataset papers are single-blind: authors are visible, so claim your work openly there.

## Output

```text
[MMSys closest] <system> -> rerun / retrained / described only
[Fields matched] <n of 8>
[Objective equalized] yes/no, retrained <list>
[Standards checked] <documents, versions>
[Metric validity] <metric -> validated on what>
[Blind rule] double (third person) / single (first person)
```

## Reverify each cycle

- Which tracks are blind this year.
