---
name: stacs-poster
description: Use when asked to make a poster about a STACS paper, whether for the conference, a department day or a related workshop. Gives a theory-poster layout. Does not assume STACS runs a poster session.
---

# STACS poster

## Check that you need one

The STACS 2027 pages read on 7 December 2026 do not mention a poster session or poster size; the programme was still TBA. Do not print anything for STACS unless the organisers announce one. Most uses of a STACS poster are elsewhere: a group retreat, a faculty research day, a summer school.

Source: https://events.gwdg.de/event/1460/program

## What a theory poster is for

It starts conversations. The visitor stands for a minute and should leave with the question and the answer. Proof details happen by talking, with a pen.

## Layout, three columns

| Left | Middle | Right |
|---|---|---|
| Problem with a drawn instance | Main theorem, very large | Where it sits among known bounds |
| Why it is hard | The key idea as a picture sequence | One open problem |

Title across the top, authors, affiliations, and a QR code to the public full version.

## Limits that keep it readable

- About 300 words of running text, excluding the theorem.
- Body text readable from two metres; test by printing on A4 and reading at arm's length.
- One theorem. A second result gets a single line.
- No proof longer than four steps.

## Drawing the idea

Show the object before and after the key operation: the graph before and after contraction, the automaton before and after state merging, the interval of the parameter that your argument covers. Use two colours with meaning, and make them distinguishable in greyscale and for colour-blind readers.

## Consistency with the paper

Copy theorem statements from the final version, not from memory or an early draft. If the camera-ready corrected a bound, the poster shows the corrected one.

## Output

```text
[Poster] needed for <event>, size <from host>
[Theorem] <text> [Idea picture] <description>
[Words] <n> [Link] <public full version>
```

## Reverify each cycle

- Whether this edition announces posters, and their size.
