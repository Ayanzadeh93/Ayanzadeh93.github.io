---
name: mmsys-writing-style
description: Use when writing MMSys papers: opening with a visible failure, describing pipelines precisely, and reporting AI in the methods. Does not apply page limits.
---

# MMSys writing style

Use this for language and figures.

Call: https://2027.acmmmsys.org/research-track.html

## Make the failure visible

Page 1: a strip of frames, or a buffer and bitrate timeline, from one trace with a name. Arrows where it goes wrong. The caption carries the numbers: content, resolution, codec, trace, player. Then in text: how often this happens, over how many sessions.

Reviewers judge technical merit and novelty, experimental validation, and clarity of presentation. In a field with many moving parts clarity is mostly about naming the part.

## One paragraph, one station

Describe the pipeline in the order media travels. For each station: input, output, time taken, what you changed, what you left at default. Draw it once, number the stations, and refer by number all the way through. A reader should be able to answer "where is the buffer, and how large?" in five seconds.

## Vocabulary

| Word | Pin down |
|---|---|
| Quality | Metric, model version, viewing condition, or people |
| Latency | Glass to glass, motion to photon, join, or interaction |
| Bitrate | Encoded, delivered, or average of ladder |
| Stall | Definition, minimum length, start-up counted or not |
| Real time | Deadline in ms and the share of frames that meet it |
| Immersive | Degrees of freedom, resolution per degree, headset |
| Energy | Device part, duration, screen brightness |
| QoE | Which model, trained on what, or which questions |

Do not write "perceptually lossless" without people who could not tell.

## AI in the methods

The page quotes ACM's policy updated on 14 May 2026. AI used to conduct the research has to be described in detail in the methods section: design, data creation or selection, code, implementation, simulation, analysis, testing, artifacts, charts. Writing assistance needs no disclosure. All authors answer for content problems, with rejection before publication or retraction after.

A methods paragraph that satisfies it names tool and version, task, what was checked by whom, and what remained unverified:

> The player's adaptation module was drafted with [tool, version, month]. Two authors rewrote the buffer logic and tested it against [reference] on 40 traces. Plot scripts were generated and checked against raw logs for Figures 4 and 6.

Generated test content is data creation. So are synthetic voices and faces, and they need rights as well.

## Related habits

Report medians with spread, as sessions are skewed. Put frames at native resolution, cropped, not scaled. Give the clip's source and licence in the caption.

## Output

```text
[MMSys prose] <section>
[Visible failure] frames/timeline, trace named: yes/no
[Stations numbered] <n>, buffer location findable: yes/no
[Terms pinned] <word -> definition>
[AI in methods] tool, task, check: <paragraph ready / none used>
[Frames] native crop, licence in caption: yes/no
```

## Reverify each cycle

- The quoted ACM policy and its date.
