---
name: hpdc-oral
description: Use when turning an accepted HPDC paper into a talk at FCRC. Builds it around one job on one machine and plans for a mixed audience. Does not design a poster.
---

# HPDC oral

Use this when the program is out. The 2027 call gives no talk length, so none is stored. Ask the session chair for minutes and whether questions are inside them.

Call: https://hpdc.sci.utah.edu/2027/calls-cfp.html

HPDC 2027 runs inside the Federated Computing Research Conference in Atlanta. The home page lists the main conference for 7 to 9 June and workshops for 10 June. People from other meetings may walk in. Your first two minutes should work for someone who has never submitted a batch job.

## Follow one job

Pick one real job and stay with it: its nodes, its timeline, the moment it stalls.

1. **The timeline.** One horizontal strip per node, colour and pattern for compute, communicate, wait. Point at the wait.
2. **Why it waits.** The cause, in terms of the shared resource.
3. **What people do today.** One strip: the usual fix, and where the wait moved.
4. **The idea.** Same strip with your change. Let the audience see the wait shrink before you name the technique.
5. **The evidence.** One plot across node counts, with the ideal line and the baseline. Say aloud what the vertical axis is and where the crossover lies.
6. **Interference or failure.** Ten seconds of the same job with a neighbour, or with a node killed.
7. **What it costs, and who should not use it.**
8. **What a center would change on Monday.** This is your relevance item, spoken.

For a tools or experience paper, replace 4 and 5 with the operating history: a calendar strip of releases, users, and incidents, then the two lessons that surprised you.

## Plots for a large room

Log axes need a spoken translation: "each step is double". Mark the largest run with its node count in the plot. Never show the whole evaluation grid. A stacked bar for 14 applications is a page, not a slide.

## Questions to expect

- "Is that Slurm's default?" Know the version and settings.
- "Did you compare with the vendor library?" Have the slide.
- "What happens at 10x the nodes?" Say what breaks first, and that you have not run it.
- "Can I get the trace?" The answer and the link.

## Trouble

| Trouble | Remedy |
|---|---|
| Speaker cannot travel | Tell the chairs early, and agree on a co-author |
| Live login to the machine | Never. Maintenance happens. Play a recording |
| Ten backup slides in order of writing | Order them by likelihood of the question |

## Output

```text
[HPDC talk] minutes <n>, source <who>
[Job shown] <application, nodes>
[Beats] timeline, cause, usual fix, idea, scaling, fault, cost, Monday
[One plot] <figure>, crossover at <x>
[Backup] <question -> slide>
```

## Reverify each cycle

- Slot, place, and presenter rules. The call page does not give them.
