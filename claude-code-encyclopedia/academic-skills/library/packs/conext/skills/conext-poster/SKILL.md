---
name: conext-poster
description: Use when CoNEXT posters come up. Distinguishes a poster from a PACMNET paper, checks for a poster call, and lays one out. Does not cut a talk.
---

# CoNEXT poster

The paper call says accepted PACMNET papers are presented. It does not say with posters, and it describes no poster track: https://conferences.sigcomm.org/co-next/2027/#!/cfp

Open the conference site's menu and look for posters, demos, and a student workshop. Each is its own call with its own length and deadline. If nothing is listed, ask the general chairs. Store no board size until you have read it there.

## Should this be a poster?

Good reasons: a measured anomaly you cannot explain yet, a testbed others may use, a negative result, a first deployment. Poor reason: a rejected paper shrunk.

Consider the lock. A poster that discloses the idea with your name does not reset the 12 months, and may make a later double-anonymous review harder. The call for papers accepts versions on servers without peer review. It does not mention posters, so ask before relying on that.

## Layout for network people

Draw the path across the full width, left to right, as a spine. Hang everything from it:

- above the spine, what is observed at each point: a small plot under its own box
- on the spine, the place you change, in the only strong colour
- below the spine, what each party must do, and what they gain

The title is a finding: "Half of the retransmissions at this access point repair packets that had arrived." Use yours. Under it a line with method, dates, and sample size.

One corner: what it does not show. Another corner: code, data, and a person's address.

## Print checks

- Read at two metres: axis labels too.
- Lines told apart without colour.
- Every plot has n and a date.
- No addresses, host names, or customer names in screenshots.
- A colleague from another area can trace the packet without help.

## Talking

Open with a question to them: "What do you run at the edge?" Then show where they are on the spine. Networking posters go well when the visitor's network becomes the example. Write down what they say, particularly "we see that too", and "we see the opposite".

Offer two minutes or none. Keep a tablet with the raw trace for those who do not believe the plot.

## Output

```text
[CoNEXT poster] call found at <URL> / not found, asked <whom>
[Why a poster] anomaly / testbed / negative / deployment
[Finding as title] <sentence, n, dates>
[Spine] <points on the path>
[Anonymity effect on a later paper] <considered: decision>
[Board] <size from the rule>
```

## Reverify each cycle

- Poster, demo, and student calls, their deadlines, and whether they count as prior publication.
