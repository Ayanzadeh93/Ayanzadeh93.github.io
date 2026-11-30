---
name: cidr-poster
description: Use when thinking about posters or demos at CIDR. The call offers papers and demos and no poster track, so this shapes a demo that argues. Does not prepare the paper talk.
---

# CIDR poster

The CIDR 2027 call invites two kinds of contributions: papers and **demos**. No posters are mentioned: https://www.cidrdb.org/cidr2027/cfp.html

A demo uses the same one slot per person as a paper, has the same deadline, and is interleaved with papers in the single track. It is not a side event.

## Is it a demo?

Choose a demo when seeing is the argument: an interaction nobody believed possible, a system where a thing that always takes an hour takes a second, a failure that does not happen. If screenshots and a paragraph convince as well, write the paper.

## Submission

A video, in HTML or MPEG, or a description in at most six pages in the paper format. Names shown. A video should need no explanation by mail:

| Seconds | Show |
|---|---|
| 0 to 10 | The thing happening, at real speed, clock visible |
| to 30 | The same with today's systems |
| to 60 | Why it is possible: one drawing |
| to 120 | Something the viewer did not expect, such as their own question answered, or a component killed |
| to 150 | What is not implemented, said aloud |
| to 180 | What follows if it is right |

The call gives no duration. Three minutes is a guess at patience. No music. Captions. Real data that may be shown.

```bash
ffprobe -v error -show_entries format=duration,format_name -show_entries stream=codec_name,width,height -of default=nw=1 demo.mp4
```

## On stage

Single track means everyone watches. A demo fails publicly, so build three layers: live, recorded with a clock, and stills. Switch after one failure, and go on talking. Everything local. A second machine, identical, already logged in. Large type, light theme, no notifications.

Let the room choose an input at least once. It is worth ten rehearsed queries. Prepare for the input that breaks it, and for saying: "That is the limit. Here is why."

## If you wanted a poster

Alternatives at the conference: the gong show, the evenings, a table with a laptop. Elsewhere: workshops at SIGMOD and VLDB, or their demo tracks. If a poster session appears in a future call, take size and rules from it, and not from here.

## After

Final versions of demos, like papers, have no page limit and are published. Add a description with the argument, a link to the recording, and the maturity label from `cidr-artifact`.

## Output

```text
[CIDR demo] seeing is the argument: <what> / better as paper
[Submission] video <s, format> / description <n of 6>
[Video] real speed, clock, today's system, not-implemented said
[Layers] live, recorded, stills; second machine ready
[Room's input] invited, limit known
[Slot] this is each author's only submission: confirmed
[Posters] none in the call
```

## Reverify each cycle

- Kinds of contribution, video formats, and whether posters exist.
