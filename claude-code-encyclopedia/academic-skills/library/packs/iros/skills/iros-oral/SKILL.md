---
name: iros-oral
description: Use when turning an accepted IROS paper into the assigned talk. Confirms the slot, states the robot and one result, and does not play an uncleared video. Does not design a poster.
---

# IROS oral

Use this after the session type is known. Confirm the minutes on the presenter page. The 2026 call asked authors to indicate an oral-format preference by 30 June 2026. That is a preference, not the slot length.

Plan about one content slide per minute after the title. The sentence the room should repeat is what the robot did, not the algorithm name.

Show the platform, the task, the one result, and the failure if the slot allows it. Numbers come from the camera-ready paper. If the result was simulation, say so out loud.

A video clip has to be the one you already cleared. Do not play a lab tour.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Slides past the slot | The result is never shown | Cut to platform, task, one result |
| A number that is not in the paper | The talk and the proceedings disagree | Use the camera-ready cell |
| Simulation described as a field run | The talk overclaims | Say the simulator |
| An uncleared clip | Do not play it | Use a figure from the paper |

## Output

```text
[IROS oral] <minutes> confirmed: yes/no
[Claim spoken] <one line>
[Setting said aloud] robot / simulation
[Slides] <count>
[Video] none / cleared / blocked
```

## Reverify each cycle

- Slot length, and whether questions are inside the clock.
- Slide format and the upload deadline.
- The oral-format mail. It can differ from the 2026 preference date.
