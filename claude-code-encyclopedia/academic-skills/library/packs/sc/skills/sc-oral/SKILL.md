---
name: sc-oral
description: Use when building and rehearsing an SC paper talk for the Denver sessions: one bottleneck, one mechanism, scaling evidence and honest limits in a large theater room. Does not set slot length.
---

# SC oral

Paper talks are scheduled for Tuesday to Thursday of conference week. The papers page gives 16 to 18 November 2027 in its on-site section and prints 16 to 19 near the top, so check your session in the online schedule, which the page says is published by September 2027. The pages read do not state the talk length; get it from the session chair or speaker instructions.

Rooms are theater rooms with projector, screen, podium and a lapel or handheld microphone.

## A shape that fits any slot

| Share of time | Content |
|---|---|
| 15 percent | The machine, the workload and the cost you attack |
| 10 percent | Why the obvious fix fails |
| 35 percent | Your mechanism on a four-process example |
| 30 percent | Evidence: one scaling plot, one breakdown, one cost |
| 10 percent | Limits and what you would do next |

## Animate the schedule, not the logo

For communication and scheduling work, a timeline with lanes per device shows the idea faster than equations. Draw the old timeline, then move blocks until it becomes the new one. Keep colours consistent with the breakdown chart later.

## Plots for the back row

Redraw every figure for the screen. Axis text at least as large as your slide body text, two or three series, the ideal line dashed, and the takeaway written as the slide title: "Efficiency holds to 256 nodes, then I/O dominates."

## Judges in the room

If the paper is a best paper, best student paper or reproducibility finalist, the selection committee attends the presentation. For the reproducibility award, add one slide that shows how someone else would rerun the central result and what the scaled-down reproducer keeps and loses.

## Questions to prepare

- What happens with node failures or stragglers?
- How much preprocessing or memory does it cost?
- Does it help at two nodes, or only at hundreds?
- Which part would you upstream into a library?
- What did not work?

## Output

```text
[Slot] <minutes, confirmed by whom>
[Bottleneck slide] <title>
[Evidence slides] <n>
[Backups] failures, memory, small scale, reproducer
```

## Reverify each cycle

- Session dates, length, equipment, award judging.
