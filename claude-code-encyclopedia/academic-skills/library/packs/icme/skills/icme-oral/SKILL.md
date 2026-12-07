---
name: icme-oral
description: Use when preparing an ICME oral presentation in Xiamen: media that plays reliably, one comparison people can judge, and a short story. Does not assume a time slot.
---

# ICME oral

The technical program committee decides which accepted papers are oral and which are poster. Slot length was not published on the pages read. Ask the session chair and build for 12 minutes with a 15-minute version.

## Structure

| Part | Share |
|---|---|
| The failure, shown or played | 15% |
| Why current methods do it | 15% |
| One idea | 30% |
| Evidence, including one side by side | 30% |
| Limit and takeaway | 10% |

## Media that works in a room

- Embed files locally. No streaming.
- Play each comparison twice, naming what to watch or listen for before the second time.
- Label A and B on screen. Do not rely on colour alone.
- Audio over a hall system loses detail. Normalise loudness across versions so ours is not just louder.
- Have still frames as a fallback.

## Slides

One result per slide with the claim as its title. Tables cut to the rows you discuss. Large fonts for axis labels.

## Questions

Prepare backup slides for: runtime, failure cases, training data, licence, and the closest recent method.

## Rehearse

Once on the machine and adapter you will use. Time it with the videos running.

## Opening thirty seconds

Do not read the title. Play the failure: "Listen to the second speaker." Then: "Every system we tried does this. Here is why, and what fixes most of it."

## When the video will not play

Say what it would show, show the three still frames, move on. Never spend more than twenty seconds debugging in front of the room.

## Answering questions

Repeat the question for the room, answer in two sentences, offer to continue after the session. "We did not test that" is a complete answer, followed by what you would expect and why.

## Output

```text
[Talk] <minutes> planned, <min> measured
[Demo moments] <list>
[Fallbacks] stills, second laptop, PDF
[Backup slides] <list>
```

## Reverify each cycle

- Slot, equipment, remote rules.
