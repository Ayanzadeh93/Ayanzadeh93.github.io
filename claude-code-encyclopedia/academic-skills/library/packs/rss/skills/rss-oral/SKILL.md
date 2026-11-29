---
name: rss-oral
description: Use when turning an accepted RSS paper into a talk. States the falsifiable claim and one result inside the assigned slot. Does not design the demo booth.
---

# RSS oral

Use this after the session type is known. A demo session is not this skill. Confirm the minutes. No slot length is stored here.

The sentence the room should repeat is the claim, including what would have falsified it. Then one result. If it was a simulation, say so. Numbers come from the camera-ready paper.

Do not tour related work. Questions go on a backup slide. Do not invent a trial on stage.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Slides past the slot | The result is never shown | Cut to claim and one result |
| A number that is not in the paper | The talk and the paper disagree | Use the camera-ready cell |
| Simulation described as hardware | The talk overclaims | Name the simulator out loud |
| A demo video that was not in the submission | The talk adds a result | Do not play it |

## Output

```text
[RSS oral] <minutes> confirmed: yes/no
[Claim spoken] <one line>
[Setting said aloud] robot / simulation / demo
[Slides] <count>
```

## Reverify each cycle

- Slot length, and whether questions are inside the clock.
- Slide upload deadline and format.
