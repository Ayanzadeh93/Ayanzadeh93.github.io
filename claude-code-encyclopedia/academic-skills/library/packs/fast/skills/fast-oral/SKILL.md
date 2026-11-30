---
name: fast-oral
description: Use when preparing a FAST talk of 20 minutes including questions on your own laptop. Uses the published presenter rules and a timeline of one operation. Does not make posters.
---

# FAST oral

Use this with the official instructions: https://www.usenix.org/conference/fast27/instructions-presenters

## Rules, FAST '27

- 20 minutes in total. Recommended: 15 to speak, 5 for questions.
- One presenter per paper, a co-author, named on the presenter form. Changes are reported.
- Your own laptop, with HDMI. Adapters, laptop, and clicker are not provided. Slides stored locally and not in the cloud. 16:9.
- Lavalier microphone.
- Send a PDF of slides soon after the talk.
- Permission for everything shown.

## Fifteen minutes on one operation

Choose a write, a read, or a recovery, and a time axis. Return to the same axis all the time.

| Minute | Screen |
|---|---|
| 0 to 1 | The operation on a time axis: 80 microseconds, and once an hour 900 milliseconds. Why? |
| to 3 | Zoom into the 900: who holds what |
| to 4 | The belief that made this design right in its day |
| to 5 | What changed |
| to 8 | The idea on the same axis: write path, read path |
| to 9 | Crash here, here, and here. What survives |
| to 11 | Evidence: distribution at steady state, with background work |
| to 12.5 | A second device or a production month |
| to 13.5 | What it costs, and the losing workload |
| to 15 | What others can take: rule of thumb, code, trace, badges |

Numbers are placeholders. Crash at minute 8 is not optional in this room.

## For deployed systems

Three lessons, each: we believed, it happened, the graph, now we do. Take five minutes for each. Show the incident's graph with real time axis. Say what you still do not know.

## For short papers

The call says short papers are not called out in the program. Expect the same slot unless told. One mechanism, slowly.

## Slides

Log axes announced aloud. Percentile curves with one point labelled. Never six YCSB charts. Device names readable. Animations: simple builds, since the laptop is yours, but test on another screen. Colour plus line style.

## Questions

"Steady state?" "Which firmware?" "FUA and flush?" "Recovery time at 100 TB?" "Memory?" "Trim?" "What if the device lies?" "Does the gain remain with the next generation?" Prepare a slide for the first four. Five minutes hold three questions: answer in two sentences.

## Output

```text
[FAST talk] 15 + 5 · presenter <co-author>, form sent
[Operation] <x>, axis <unit>
[Crash slide] yes · [Steady state] said
[Cost and loser] minute <n>
[Own laptop] HDMI adapter, clicker, local copy, 16:9
[Permissions] <n of n> · [PDF] to send after
[Backup] state, firmware, recovery, memory
```

## Reverify each cycle

- Minutes, equipment, and presenter form.
