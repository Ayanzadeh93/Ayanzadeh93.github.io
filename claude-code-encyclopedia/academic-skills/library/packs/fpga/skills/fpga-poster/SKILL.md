---
name: fpga-poster
description: Use when an FPGA long or short submission is accepted as a poster. Clarifies what is published and lays out a board around a floorplan. Does not trim the talk.
---

# FPGA poster

Use this if the decision is a poster. Both categories may be accepted as one, so every author should know before submission that it can happen.

Call: https://www.isfpga.org/call-for-papers/

## Ask four things first

The 2027 call does not answer them.

1. What is published: full paper, short paper, abstract, or nothing?
2. Does accepting it prevent sending the full work elsewhere?
3. Board size, orientation, and hours.
4. Is there a short spoken introduction?

Write the answers where all authors see them. Then decide: accept, or withdraw and submit the full version to another venue.

The presentation rule speaks of each accepted submission: an author presents it, or it is not included in the library. Assume it applies.

## The board

Hardware people read a poster from the picture outward. Put the device in the middle.

- **Centre**: floorplan, fabric tile, or pipeline, big enough to point at, before and after, same scale.
- **Around it**, callouts with numbers: path delay here, congestion there, BRAM saved here. Each callout touches the thing it describes.
- **Upper left**: the problem in one sentence and a tiny plot.
- **Lower left**: how the method works, on a toy example.
- **Right**: result table with three rows, stage and seeds in the header, and the row that got worse.
- **Lower right**: code, reports, contact.

Title as a result, with unit: "Sharing one carry entry per cluster packs 11% more soft multipliers." Put your own number there.

## Bring

Saved reports on a tablet, searchable. People will ask for the worst path of a design you did not list. A printed page of raw numbers to give away works better than a QR code in a hall with poor signal. If legal, a small board running something visible.

## Compress a 10-page paper

Do not shrink its pages. Take one claim, the figure that proves it, and the toy example. If the paper had three contributions choose the one the reviews liked.

## At the board

Ask which family and tool the visitor uses, then answer in those terms. Note every "we tried that". The people who designed the device may be standing there, and it is the cheapest review you will get.

## Faults

| Seen | Better |
|---|---|
| Rainbow floorplan with no labels | Two colours, hatching, direct labels |
| Every benchmark | Three and the mean |
| Ratio without stage | Stage in the header |
| Claims beyond the accepted text | Same claims |

## Output

```text
[FPGA poster] publishes <what> · conflicts with later submission: yes/no/asked
[Decision] accept / withdraw, agreed by all authors
[Board] <size, hours, source>
[Centre] <picture> · callouts <n>
[Claim kept] <one> · [Worse row shown] yes/no
[Presenter] <name>
```

## Reverify each cycle

- The poster outcome and its publication form, which need an answer from the chairs each year.
