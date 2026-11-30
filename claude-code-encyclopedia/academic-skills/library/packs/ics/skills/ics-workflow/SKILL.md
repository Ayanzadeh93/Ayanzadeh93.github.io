---
name: ics-workflow
description: Use when planning an ICS submission around one of two cycles, a 3-day rebuttal, and a fixed author list. Sequences machines, measurements, and writing. Does not produce any of them.
---

# ICS workflow

Use this to set order. Dates below are from 2026 and give only the shape of a year.

Call: https://dipsa-qub.github.io/ICS2026-webpage/call-for/call-for-papers.html

## Shape of a cycle

Abstract, a week later the paper, six to eight weeks of review, rebuttal of three days, decision one to two weeks after it, and camera-ready about four weeks after that. In 2026 the conference was 6 to 9 July in Belfast.

The pages read did not state a time zone for the deadlines. Look at HotCRP, where one site per cycle is used.

## Dependencies

```text
profile ──> bottleneck sentence ──> mechanism ──> kernel result
                     │                               │
                     └─> baseline tuned ─────────────┤
                                                     v
              second machine ──> application result ──> figures ──> text
```

The long poles are the second machine and the application. Start both when the kernel result first looks good, and before it is polished.

## Schedule for eleven pages and no appendix

| Weeks left | Work | Stop if |
|---|---|---|
| 12 | Profile on the target, with the tool and version saved | No single bottleneck |
| 10 | Best available baseline, tuned, with flags | It already solves it |
| 8 | Mechanism on kernels | Gain below noise |
| 6 | Second architecture or node type | Gain disappears and nobody knows why |
| 5 | Application end to end | Less than a few percent of total time |
| 4 | Scaling, energy if claimed | |
| 3 | Draft at 11 pages | Claims outnumber figures |
| 2 | Reading by someone from another layer | They cannot state Y |
| 1 | Anonymity, conflicts of four years, PDF metadata | |

"Stop if" means change the claim, not the threshold.

## People

All authors are declared up front, and none may be added or removed after acceptance. Conflicts: four years, not only for the committee list, because others may review. Build that list with each author early.

## While under review

Do not advertise the submission or its technical report or repository between the deadline and the public announcement of results, on social media, blogs, or pages. Do not contact committee members about it. Either can end the paper, and the second immediately. Keep the machine allocation through the rebuttal, as three days is not enough to apply for another.

## Output

```text
[ICS plan] cycle <1/2> · next <date, zone>
[Critical path] second machine <state>, application <state>
[Stop rules hit] <none / which, new claim>
[Authors] declared, final: yes/no · [Conflicts] four years: <n of n>
[Allocation] until <rebuttal end>
[Publicity] paused from <deadline>
```

## Reverify each cycle

- Dates, number of cycles, and time zone.
