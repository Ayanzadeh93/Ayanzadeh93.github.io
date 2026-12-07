---
name: esa-poster
description: Use when making a poster from an ESA paper, for a lab event, summer school or any session that asks for one. Gives layouts for theory and engineering results. Does not assume ESA has posters.
---

# ESA poster

## ESA itself

The ESA 2026 call, programme and registration pages read on 7 December 2026 list talks, keynotes and a business meeting for ESA and no ESA poster session; the only poster session seen in the programme belonged to the PACE challenge at IPEC. Do not prepare an ESA poster unless organisers ask.

Source: https://algo-conference.org/2026/program/

## Two layouts

**Theory (Tracks A and S)**

| Zone | Content |
|---|---|
| Top | Title as a claim, authors |
| Left third | Problem and instance drawing |
| Centre | Theorem and a three-step picture of the algorithm or proof |
| Right third | Bounds comparison, open question, link |

**Engineering (Track E)**

| Zone | Content |
|---|---|
| Top | Title with the headline factor and its condition |
| Left | What is slow and why (a memory access picture) |
| Centre | Two plots: speed across instances, scaling |
| Right | Where it loses, how to get the code |

## Writing for a passer-by

A title like "Rank queries with one cache miss" (invented) says more than "On succinct data structures". The headline factor must carry its condition: "2x faster on uniform keys above 10^8", not "2x faster".

## Figures

- Vector graphics, regenerated at poster size; do not enlarge a paper figure with 7-point labels.
- Colour plus line style, so it reads in greyscale.
- Pseudocode no longer than ten lines, and only if you will point at it.

## A Track S poster can be the proof

If the argument is short, print all of it, large, with the key step boxed. Visitors can read it while you talk to someone else.

## Word budget

About 350 words. If more is needed, the poster is trying to be the paper. Give the full version through a QR code and test the code from a phone.

## Practice

Have a 30-second version (claim and picture) and a 3-minute version (add the idea). Keep paper and pen at hand for the question that needs a drawing.

## Consistency

Take numbers and theorem statements from the final published version. Check units on every axis and the aggregation used for the headline factor, and be ready to say what it was.

## Printing

Ask the host for size and orientation before designing; none is given by ESA. Export to PDF with fonts embedded and proof it on a small print.

## Output

```text
[Event] <name, requested size>
[Headline] <claim with condition>
[Figures] <two> [Loses when] <line>
[Link] <full version or archive>
```

## Reverify each cycle

- Whether the new edition announces any ESA poster session.
