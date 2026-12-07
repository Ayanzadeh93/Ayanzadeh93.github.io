---
name: approx-random-poster
description: Use when turning an APPROX or RANDOM result into a poster for a workshop, institute programme or department event. Gives a layout for ratios, query bounds and constructions. Does not assume these conferences hold posters.
---

# APPROX/RANDOM poster

## Not part of the programme seen

The 2026 schedule shows contributed talks, two plenaries, a short presentation about a journal, a banquet and an optional Estimathon, and no poster session. Do not prepare a poster for APPROX/RANDOM unless organisers announce one.

Source: https://cs-people.bu.edu/aene/approxrandom2026/program.pdf

## When one is wanted elsewhere

Semester programmes, student days and summer schools often ask. Get the size from them.

## The number line

For this community the fastest visual is often a line showing the quantity with known points:

```text
approximation ratio (maximization, invented values)
0.5 -------- 0.53 -------- 1-1/e -------- 1.0
greedy       this work     hardness
```

A reader sees at once what is new and what remains. For query or space bounds use powers of n on the line; for seed length use the dependence on n and on error separately.

## Layout

| Panel | Content |
|---|---|
| Header | Claim as title, authors |
| 1 | Problem, small drawn instance |
| 2 | Number line and theorem |
| 3 | Algorithm in four short steps |
| 4 | Why it works: the key inequality or invariant with a picture |
| 5 | Open gap and link to full version |

## Pseudocode on posters

Four to six steps in words. Name subroutines instead of expanding them. Colour the step that is new.

## Legibility

- Theorem readable from three metres.
- Math at a size where subscripts survive; subscripts of subscripts do not belong on a poster.
- No more than two colours with meaning, distinguishable without colour.

## Talking script

Thirty seconds: problem and number line. Two minutes: algorithm. Five minutes: analysis on a whiteboard or notepad. Let the visitor choose the depth by asking.

## Accuracy

Copy constants from the final version. Round in the safe direction: a ratio lower bound of 0.5312 may appear as 0.531, never 0.532.

## Before printing

Print at a quarter size and read it. Check that the QR code opens the public full version and not an anonymous review copy.

## Output

```text
[Event] <name, size>
[Number line] <known points and ours>
[Panels] 5 [New step highlighted] <which>
[Link] <public full version>
```

## Reverify each cycle

- Whether a future edition adds a poster session.
