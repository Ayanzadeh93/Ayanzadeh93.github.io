---
name: assets-oral
description: Use when turning an accepted ASSETS paper into a talk. Covers the slot, one access claim, and a presentation the audience can follow if they cannot see the slides. Does not design the poster.
---

# ASSETS oral

Use this after the session type is known. A poster uses `assets-poster`.

Confirm the minutes on the current presenter page. Plan about one content slide per minute after the title. The sentence the room should repeat is the access claim, not the system name.

Show the barrier, the people, the one result, and the failure if the slot allows it. Do not tour related work. Numbers come from the camera-ready paper.

The talk has to be followable without seeing the slides. Read the claim. Do not say "as you can see" unless you also say what is there. Caption any video. Do not play participant audio that was not cleared for a room.

Questions go on backup slides. Do not invent a session on stage.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Slides past the slot | The result is never shown | Cut to barrier, people, one result |
| "As you can see" with no spoken description | Part of the room misses the result | Say the finding aloud |
| A number that is not in the paper | The talk and the proceedings disagree | Use the camera-ready cell |
| Uncleared audio in a demo | Do not play it | Use a captioned frame |

## Output

```text
[ASSETS oral] <minutes> confirmed: yes/no
[Claim spoken] <one line>
[Slides] <count>
[Described without the screen] yes/no
[Video] none / captioned / blocked
```

## Reverify each cycle

- Slot length, and whether questions are inside the clock.
- Slide format and the upload deadline.
- Caption and audio-description rules for that year.
