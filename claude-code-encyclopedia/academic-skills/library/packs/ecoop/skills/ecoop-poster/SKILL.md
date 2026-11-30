---
name: ecoop-poster
description: Use when showing ECOOP work as a poster or demo, for example at one of its co-located workshops. Lets people write a program and see the answer. Does not invent a track.
---

# ECOOP poster

Use this only after finding who hosts posters.

Call: https://2027.ecoop.org/track/ecoop-2027-technical-papers

## Status

On 30 November 2026 the ECOOP 2027 site listed technical papers, artifact evaluation, and workshops (DEBT on debugging techniques, FTfJP on formal techniques, ICOOOLPS on implementation and optimization, PLF+PLAID on local-first software, VORTEX on runtime monitoring). It listed no poster track, size, or deadline. Workshops have their own rules: ask their chairs. Do not print before someone has given you a size.

## A poster which can be questioned

Language posters are usually rule figures that nobody reads. Make one on which people can try programs. In the middle: six small programs in two columns, "accepted" and "rejected", with a reason of one line under each. Two of them should surprise.

```text
+----------------------------------------------------------+
| TITLE AS A QUESTION ABOUT A PROGRAM                      |
+-------------+-------------------------+------------------+
| Today:      |  ACCEPTED   | REJECTED  | The one premise  |
| what tools  |  P1         | P4        | in words         |
| say         |  P2 (!)     | P5 (!)    | in symbols, small|
|             |  P3         | P6        |                  |
+-------------+-------------------------+------------------+
| On real code: n projects, changes needed, lost programs  |
| You may rely on: one sentence  |  Try: link, 2 minutes   |
+----------------------------------------------------------+
```

Beside it, a pad of paper. Visitors write a program, and you answer. Photograph the sheets, since they are the best test suite you will get.

## With a laptop

Editor with the checker, six files opened, one empty one. No network needed. Font at 24 points. Reset script. When the tool gives an answer you did not expect, write it down and say so.

## Text

Title as a question or sentence. Body words of 24 points or more, code of 28 or more, in a typeface with clear difference between `l`, `1`, `I`. Colour plus shape for accepted and rejected. No formal figure larger than a hand.

## Talking

"What do you program in?" decides which program you start with. One minute: question, answer, reason. Three minutes: plus the premise and the lost program. Ten minutes: they write one.

## What to show before publication

A poster with names at a conference makes later double-anonymous review at the same community harder. The FAQ allows talks and informal workshops during review, and asks not to publicize work widely. A workshop poster with a published abstract becomes earlier work whose delta you must explain.

## After

List: programs written by visitors, which surprised you, which asked for the same missing feature. The last is the next section of the paper.

## Output

```text
[ECOOP poster] host <workshop/organizers>, size <given by>
[Title] question <x>
[Programs] accepted <3>, rejected <3>, surprising <2>
[Lost programs shown] yes
[Pad / laptop] <x>, reset works offline
[Publication status] talk only / published abstract, delta later
[Visitor programs] <n>, unexpected answers <n>
```

## Reverify each cycle

- Whether a poster or student track was announced.
