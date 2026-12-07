---
name: sc-workflow
description: Use when planning an SC27 paper backwards from the 25 March abstract and 1 April paper deadlines, through the AD appendix, rebuttal, badges and final paper. Does not draft text.
---

# SC workflow

All SC27 deadlines are 11:59 PM Anywhere on Earth, as the dates page states.

## The published calendar

| Date (2027) | Event |
|---|---|
| Thu 25 February | Paper submissions open |
| Thu 25 March | Abstract submissions close |
| Thu 1 April | Full papers close, marked no extensions |
| Wed 28 April | AD appendix due (mandatory) |
| 31 May to 3 June | Review and rebuttal period |
| Thu 1 July | Notifications |
| Mon 26 July | AE appendix (optional) and badge application |
| Mon 2 August | AD/AE committee feedback |
| Mon 9 August | Revised AD and AE, if applicable |
| Wed 25 August | Artifact freeze |
| Mon 30 August | Final paper |
| 14 to 19 November | Conference in Denver |

Dates page: https://sc27.supercomputing.org/all-dates-deadlines/

Two inconsistencies to keep in mind. The papers page also says authors have two weeks after submitting to complete the AD/AE form, while the dated table leaves almost four; plan for the shorter and treat the table as the outer bound. The badge page prints the badge application as Monday 24 July, which is a Saturday in 2027; the other two pages put it on 26 July.

## Machine time is the real schedule

SC papers are usually limited by allocations and queues, not by writing. Count backwards from 1 April:

1. By mid December 2026: allocations named, with node-hours remaining and their expiry date. Many centre allocation years end around a calendar boundary, so check yours.
2. January: single-node baselines tuned and frozen. Instrumentation overhead measured.
3. February: scaling runs at small and middle node counts, each repeated. First figures drawn by script.
4. First two weeks of March: the large runs. Request the reservation early and check the centre maintenance calendar.
5. 25 March: abstract, title, areas and conflicts entered.
6. Last week of March: only writing and reruns of points that look wrong. No code changes that touch measured paths.

## Reserve time after 1 April

The AD form is a second deliverable with its own date. Keep the person who knows the build recipe free in April. In late May, keep a small queue allocation alive so that one experiment can be run if a reviewer question needs it.

## Summer obligations

Acceptance on 1 July is followed by a dense August: AE appendix, committee questions, a DOI by 25 August, final paper five days later. If the paper's results came from a machine that will be retired or reconfigured over the summer, capture environment files now, while the machine still exists in that state.

## Node-hour budget

```text
node_hours = sum over experiments of (nodes x walltime_h x repetitions x configurations)
reserve    = 0.4 x node_hours   # failed jobs, reruns, reviewer requests, artifact checks
```

The 40 percent reserve is a rule of thumb, not an SC rule. Write the table before the first large job so that the ablation list is a choice and not an accident.

## Output

```text
[Today] <date> · days to abstract <n>, to paper <n>
[Allocation] <node-hours left>, expires <date>
[Large runs] booked <dates> or not booked
[Owners] AD form, figures, rebuttal runs
[Next action] <one>
```

## Reverify each cycle

- Every date, whether an extension policy changed, and the AD interval.
