---
name: ics-oral
description: Use when presenting an ICS paper. Teaches the audience to predict the speedup, for a room that mixes architects, compiler people, and application scientists. Does not cover lightning talks.
---

# ICS oral

Use this for the paper's talk. The pages read gave no minutes. Ask. Authors present in person.

Site, 2026: https://dipsa-qub.github.io/ICS2026-webpage/

## Goal

At the end a listener can predict, for their machine, roughly what your method would give. That is more than any bar chart leaves behind.

## Build

1. **A number that should not be.** "This loop uses 6% of the machine." Show the profile.
2. **The ceiling.** A roof plot with one dot. Where should the dot be?
3. **Who holds it down.** Animate with static steps: line by line, message by message. Use a tiny case, eight elements, two cores.
4. **The trick.** Same tiny case.
5. **Predict.** Ask the room: how much will this give? Pause. Write the model's answer.
6. **Measure.** The dot moves. Prediction and measurement together.
7. **Surprise.** Where they differ and the counter that explains it.
8. **An application.** The share, and the total.
9. **When not to use it.** The rule.
10. **Now the limit is Y.** An invitation for the next paper.

Slide 5 is the talk. Give it time.

## Mixed room

| Person | Wants | Where |
|---|---|---|
| Architect | Counters, sensitivity | 7 |
| Compiler writer | Can it be automatic? Legality | 4, backup |
| Runtime person | Overhead with no gain | Backup |
| Application scientist | Total time, effort to adopt | 8 |
| Vendor | Which generation, will it last | 10 |

## Slides

Code: at most ten lines with the moved one marked. Roof plots: log axes spoken. Scaling: mark where it bends and say why. Tables: none. Units on everything. Use shape and label beside colour. Put the machine table in the backup, with measured bandwidth.

## Questions

"Huge pages?" "Compiler flags?" "Newer vendor library?" "Frequency?" "Other precision?" "Would prefetching do the same?" "How long to port?" The answers are in the run records. Bring them on the laptop.

## Output

```text
[ICS talk] minutes <n, from chair>
[Odd number] <x>
[Tiny case] <elements, cores>
[Prediction slide] model answer <x>, pause planned
[Surprise] <difference, counter>
[Rule] use when <x>, not when <y>
[Backup] flags, pages, library, port effort
[Presenter in person] <name>
```

## Reverify each cycle

- Slot, session, and the in-person rule.
