---
name: mmsys-workflow
description: Use when planning an MMSys paper through two rounds and a possible revise-and-resubmit, or aiming at the January tracks. Orders content, traces, and subjective tests. Does not write.
---

# MMSys workflow

Use this to choose a round and protect the time a user test needs.

Call: https://2027.acmmmsys.org/research-track.html · All dates: https://2027.acmmmsys.org/deadlines.html

## 2027 calendar, read on 29 November 2026

| Track | Submit | Decision | Camera-ready |
|---|---|---|---|
| Research, round 1 | 17 September 2026 | 24 October 2026 | 19 February 2027 |
| Research, round 2 | 19 November 2026 | 22 December 2026 | 19 February 2027 |
| Special sessions, workshops | 11 January 2027 | 1 February 2027 | 19 February 2027 |
| Open source and datasets | 11 January 2027 | 1 February 2027 | 19 February 2027 |
| Demos and industry | 11 January 2027 | 1 February 2027 | 19 February 2027 |
| Doctoral symposium | 11 January 2027 | 1 February 2027 | 19 February 2027 |

Conference in Ghent, 30 March to 2 April 2027. Both research rounds are past. The registration deadline in each round was extended to the paper date. Do not count on that. The pages do not state a time zone: check HotCRP.

## Round 1 or round 2

Round 1 has a second chance built in. A Revise and Resubmit leaves 26 days (24 October to 19 November in this cycle) for a revision and a response. Round 2 has no such path on the page. So submit early if the idea is sure and one experiment is weak. Submit late if the idea is still moving.

After a round 2 rejection on 22 December three weeks remain to the January tracks. A dataset, a tool, or a demo from the same project may have a place there, if it is not the same paper.

## Order of work

1. **Content.** Licences first. Footage you cannot show cannot be evaluated by others or appear in figures. Two weeks.
2. **Traces.** Choose, filter by written rule, split into development and test. One week.
3. **Pilot of the subjective test** with five people, to find what is confusing. Approval must exist already.
4. **System.** Instrumented from the start: timestamps at each station.
5. **Objective runs.** Days of compute. Encoding ladders take longer than you think.
6. **Subjective test.** Two to four weeks with recruiting. Never in the last month.
7. **Writing**, figures with frames.

## If revise and resubmit arrives

Day 1: list required changes. Day 2: start whatever needs people. Day 20: response letter. Day 24: freeze. No new authors are allowed, so help is an acknowledgement.

## Output

```text
[MMSys plan] track <x> · round <1/2> · due <date>
[Content] licences <ok>, shareable frames <ok>
[Traces] dev <n>, test <n>, filter rule written
[Subjective test] approval <x>, pilot <date>, main <dates>
[R&R reserve] person <name>, days <n>
[Fallback in January] <track or none>
```

## Reverify each cycle

- Both pages of dates. Extensions may appear on one first.
