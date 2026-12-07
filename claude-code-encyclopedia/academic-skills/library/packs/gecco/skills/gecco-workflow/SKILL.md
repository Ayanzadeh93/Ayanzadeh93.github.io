---
name: gecco-workflow
description: Use when planning a GECCO cycle from abstract to camera-ready with the experiment budget fixed early, since independent runs set the schedule. Does not write.
---

# GECCO workflow

Evolutionary experiments are repeated runs. The calendar is set by how many you can afford.

Call: https://gecco-2027.sigevo.org/Call-for-Papers

## Dates for 2027

| Step | Date |
|---|---|
| Abstract, full papers only, at most 200 words | 18 January 2027 |
| Full and poster-only papers | 25 January 2027 |
| Notification | 19 March 2027 |
| Camera-ready | 9 April 2027 |
| Author registration | 10 May 2027 |
| Conference | 12 to 16 July 2027 |

Both submission deadlines are described as non-extensible. The call page does not state an hour or time zone. Check the submission site.

## Budget first

```text
runs = algorithms x problems x dimensions x seeds
hours = runs x evaluations x seconds per evaluation / 3600 / cores
```

Do this sum now. If it does not fit in the weeks left, reduce problem count with a stated rule, not by dropping the cases where you lose.

## Plan

- Week 1: freeze benchmark set, budgets, baselines, statistics.
- Weeks 2 to 3: tune all methods with the same tuning budget on training instances.
- Weeks 4 to 5: final runs, untouched afterwards.
- Week 6: writing, supplement, code package.
- 18 January: abstract. 25 January: paper.

## No rebuttal to lean on

The call describes no author response. Plan as if the submitted version is the only argument.

## What to freeze before any final run

Write one page: problems, instances, dimensions, budget, seeds, baselines with versions, tuning method, primary measure, test and correction. Date it. Changing it after seeing final results turns a test into a search, so if you must change it, say so in the paper.

## Abstract day

The 200-word abstract fixes what reviewers expect. Submit one that states problem, mechanism and protocol, with results you already have from pilot runs phrased no stronger than the final runs can support.

## Cluster realities

January queues are busy. Run a smoke batch of every algorithm on every problem with a tiny budget first: crashes at hour 40 are the usual cause of a missing column. Checkpoint long runs and make restart reproduce the same trajectory.

## Kill criteria

If the effect on the pre-registered measure is small or only appears at one budget, send a poster-only paper or wait. Both are better than a full paper that a track must rank below its 40% line.

## Output

```text
[Budget] <runs>, <core-hours>, fits: yes/no
[Freeze] protocol <date>, runs <date>
[Owners] runs <name>, code <name>, text <name>
[Next] <one action>
```

## Reverify each cycle

- Dates, whether a response phase has appeared.
