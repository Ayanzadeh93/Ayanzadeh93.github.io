---
name: eurosys-workflow
description: Use when planning a EuroSys paper across the spring and fall cycles, author response, artifact week, shepherding, and the revise offer. Marks what cannot be moved. Does not draft.
---

# EuroSys workflow

Use this to draw the calendar backwards.

Call: https://2027.eurosys.org/cfp.html

## The 2027 calendar, all dates AoE

| Step | Spring | Fall |
|---|---|---|
| Title and abstract | 7 May 2026 | 17 Sep 2026 |
| Paper | 14 May 2026 | 24 Sep 2026 |
| Reviews visible | 29 Jul 2026 | 6 Jan 2027 |
| Response due | 31 Jul 2026 | 8 Jan 2027 |
| Notification | 21 Aug 2026 | 29 Jan 2027 |
| Artifact | 31 Aug 2026 | 8 Feb 2027 |
| Kick the tires ends | 8 Sep 2026 | 16 Feb 2027 |
| Functional, Reproduced decided | 21 Sep 2026 | 1 Mar 2027 |
| Permanent archive | 23 Sep 2026 | 3 Mar 2027 |
| Camera-ready | 25 Sep 2026 | 5 Mar 2027 |

The call marks the four fall artifact dates "to be confirmed", and the artifact site lists the same days without that note. The home page still showed September items as upcoming, so trust the call. Conference in Rabat: the header says 19 to 22 April 2027, and the welcome text says April 19 to 23, with workshops on Monday 19. Book for the longer range until the program is out.

## Three clocks that surprise people

**Two days for the response.** Reviews on Wednesday, answer on Friday. The fall one falls on 6 to 8 January, straight after the holidays. The person who can read raw results must be at a desk.

**Ten days for the artifact.** Notification to artifact submission. It cannot be built in that time. It can be packaged in that time if it already runs.

**Four weeks at the end.** Artifact debugging, shepherd, and camera-ready share the same weeks and the same people. Assign an owner to each before notification.

## Sixteen weeks

| Week | Must exist |
|---|---|
| 16 | Profile of a tuned baseline, with the share attacked |
| 14 | Microbenchmark that would kill the idea, run |
| 12 | End-to-end prototype on one workload |
| 10 | Second baseline, configured with help from its documentation or authors |
| 8 | Page 1 and the main figure, read by someone outside the project |
| 6 | Full experiments launched, with raw logs kept |
| 5 | Failure, scale, and worst-case runs |
| 4 | Clean-machine run of the artifact by a colleague |
| 3 | 12 pages. Claims matched to figures |
| 2 | Title and abstract registered a week before the paper. Conflicts entered |
| 1 | Anonymity pass. AI disclosure written |
| 0 | Upload, download, compare |

## Branches

```text
accept (tentative) -> shepherd -> camera-ready
revise and resubmit -> following cycle, list of concerns -> accept or reject
reject -> not eligible for the immediately following cycle
revised paper rejected -> not eligible for the following cycle either
```

A spring paper offered a revision is treated as if it had been submitted to the fall deadline. If it succeeds it is in the same proceedings.

## Keep alive

The cluster, its quotas, and the student. A revision offer arrives in August or January and asks for experiments. A machine returned in June cannot answer it.

## Output

```text
[EuroSys plan] cycle <x> · next fixed date <x>
[Response desk] <person>, <two days>
[Artifact owner] <person>, clean-machine run on <date>
[Kill experiment] <result>
[Hardware until] <date of last possible revision>
[If rejected] locked until <cycle>, alternative <venue>
```

## Reverify each cycle

- Every date above, and the "to be confirmed" marks.
