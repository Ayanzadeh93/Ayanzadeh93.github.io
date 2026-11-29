---
name: vis-oral
description: Use when turning an accepted IEEE VIS paper into a talk. Shows the encoding and the task inside the assigned slot, and describes the picture out loud. Does not design a poster.
---

# IEEE VIS oral

Use this after the session type is known. Confirm the minutes. No slot length is stored here.

The sentence the room should repeat is the task and the encoding, not the system name. Show the picture. Say what it shows. Do not say "as you can see" unless you also say the finding. Numbers and quotes come from the camera-ready paper. If nobody used the encoding, do not say users preferred it.

Questions go on a backup slide. Do not invent a session on stage.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| The encoding never appears | The talk is a system tour | Open with the picture |
| "As you can see" with no spoken result | Part of the room misses it | Say the finding |
| A quote that is not in the paper | The talk and the paper disagree | Use the camera-ready text |
| Slides past the slot | The result is skipped | Cut to encoding, task, one result |

## Output

```text
[VIS oral] <minutes> confirmed: yes/no
[Encoding shown] <figure>
[Task spoken] <one line>
[Slides] <count>
```

## Reverify each cycle

- Slot length, and whether questions are inside the clock.
- Slide format and the upload deadline.
- Caption rules if you play a video.
