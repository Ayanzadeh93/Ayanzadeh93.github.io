---
name: fast-poster
description: Use when planning a FAST work-in-progress or poster. The call mentions poster sessions and lists WiP and poster chairs, but gives no rules yet. Does not shorten talks.
---

# FAST poster

The FAST '27 call says the program includes poster sessions and lists Work-in-Progress/Posters co-chairs. No call for posters, board size, or rule that accepted papers show posters was on the pages read on 29 November 2026: https://www.usenix.org/conference/fast27/call-for-papers

The FAST '28 page already links a call for posters and WiPs, which did not load (404). Watch the conference menu ("Participate") and write to the co-chairs. Until then do not choose a size.

## What belongs here

- A measurement that contradicts a data sheet.
- A crash bug found and not yet explained.
- A trace you may release, and a first look at it.
- A device nobody else has.
- A negative result: the cache policy that did not help.

Early work is what the paper call sends away. Posters and HotStorage are its place. Think about the next submission: a poster with your names is a non-peer-reviewed disclosure. Such work is permitted for papers, with links given to the chairs in the form. An archived poster abstract may be another matter. Ask.

## Board

**Time axis across the top**, full width: the operation, normal and slow. Everything hangs under its part of the axis.

- *Under the slow part*: the evidence, a histogram, the kernel or device trace.
- *Under the cause*: a drawing of who waits for whom.
- *Under the idea*: what moves where, and what it would cost.
- *Bottom right*, large: **What we do not know.** Three questions.
- *Bottom left*: device model, firmware, fullness, age, workload, n.

Title: the anomaly with a number. "Reads stall 900 ms once an hour on this drive, and trim is why." Yours, of course.

Text for two metres. Axis labels with units. Print a strip of raw data for skeptics. Bring the drive if you can: people like holding it.

## Conversations to seek

Device vendors attend. Ask what the firmware does, and expect "I can't say, but look at". Operators will tell you if they have seen it. Ask for how many. Write names and promises on the back of the strip.

Do not debate production incidents of a visitor's employer in public.

## Work-in-progress talk, if offered

A few minutes and one slide: the axis, the slow part, the question. No mechanism unless you have measured it.

## Output

```text
[FAST poster] call <URL / not published>, chairs asked <date>
[Anomaly] <number, device, firmware, age>
[Axis] hung items: evidence, cause, idea, unknown, conditions
[Questions] <three>
[Effect on a later paper] disclosure via form / archived: asked
[Board] <size from rule> / wait
```

## Reverify each cycle

- The poster and WiP call, size, and whether abstracts are archived.
