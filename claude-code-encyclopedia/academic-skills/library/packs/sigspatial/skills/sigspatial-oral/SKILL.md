---
name: sigspatial-oral
description: Use when preparing a SIGSPATIAL full talk or the mandatory lightning talk and silent video for a short paper. Walks through one place on one map. Does not make the board.
---

# SIGSPATIAL oral

Use this after the program is out. Full papers are talks. Short papers have a lightning talk with a video, and a poster. The pages read for 2026 gave no minutes for full talks. Ask the chair.

Instructions, 2026: https://sigspatial2026.sigspatial.org/poster-instructions/

## Full talk: stay on one map

Use a single map from start to end. Each slide changes one thing on it.

1. The place. Let people find themselves: scale, river, centre.
2. The question, as a point with a question mark.
3. Today's answer, drawn. Wrong, and by how much.
4. The property: the barrier, the slope, the one-way street, the sparse side of town.
5. The idea, as a change to the same drawing.
6. How it is computed: one equation or one structure, over the map.
7. Zoom out: results in other places, with the strict split.
8. The bad spot, circled.
9. What an agency, a driver, or a planner can now do.

Say the split aloud. Say the grid size. Show the naive baseline. In this room those three sentences decide whether the numbers are believed.

## Lightning talk (short papers, 2026)

- Mandatory, with the poster. Otherwise the paper is removed from the proceedings.
- A video of 60 to 75 seconds, Full HD, MPEG4, **without audio**. It plays while you speak. The next one starts when yours ends.
- Two to four slides that advance by themselves.
- Due 25 October 2026, by an upload link sent by mail.
- Sit in the presenters' area, in the seat with your poster ID, early.

Make the first five seconds a title, as you will be walking to the microphone. Then: place and question (15 s), property and idea (20 s), one number on one map (15 s), poster ID and session (5 s). Rehearse with the video running and no pause.

```bash
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height -show_entries format=duration -of default=nw=1 lightning.mp4
# silent copy at 1080p
ffmpeg -i draft.mp4 -an -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" -c:v libx264 -pix_fmt yuv420p lightning.mp4
```

## Projection

Pale basemaps vanish. Raise contrast, thicken lines, remove labels that do not matter, replace rainbow ramps. Do not use a live web map: tiles load slowly on conference networks and may show another style than the one you rehearsed.

## Questions

"Which projection?" "How large are your blocks?" "Does it work outside this city?" "What about privacy?" "Compared with last week's same hour?" "Who will maintain it?"

## Output

```text
[SIGSPATIAL talk] full <min, source> / lightning <seconds of 60-75>
[Map] <place>, one throughout
[Said aloud] split, grid size, naive baseline
[Bad spot] shown
[Video] silent, 1080p, <s>, uploaded <date>
[Poster ID, seat, session] <x>
[Presenter in person] <name>
```

## Reverify each cycle

- Slot, video length, due date, and which papers must do both.
