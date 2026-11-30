---
name: fpga-oral
description: Use when preparing an FPGA regular or brief presentation. Builds it on one bottleneck seen on the device, with timing for a long or short slot. Does not make a board.
---

# FPGA oral

Use this when the program lists your slot. The call distinguishes a regular presentation for long papers and a brief one for short papers, and gives no minutes. Ask.

Call: https://www.isfpga.org/call-for-papers/

## The audience can read a floorplan

Use that. Nowhere else will a room understand a congestion map without explanation. Start there.

**Regular talk**

1. The device with the problem region lit. One sentence: what does not fit, close, or keep up.
2. Why. The structure responsible: carry chain, crossbar, BRAM port, memory bank, tool heuristic.
3. What people do about it, and the price.
4. Your change, drawn at the same scale on the same picture.
5. A worked example: eight bits, four processing elements, one net. Small enough to follow.
6. The flow: which steps are standard, which are new.
7. Result: one table row expanded, with stage and seeds said aloud.
8. Result: where it got worse, and the reason.
9. What a device architect, a CAD developer, and a user would each take home. One line each.

**Brief talk**

Only 1, 2, 4, 7, 8. Do not speak faster. One figure, one number, one limit, and where to find the rest.

## Live hardware

A board on the lectern adds power, USB, and a projector fight. Show a recorded run with the terminal timestamp visible. If you bring the board, show it in the hallway.

## Slides

Waveforms: at most three signals, the event circled. RTL: none, or six lines. Tables: one row at a time. Utilization as bars against the device's total so people see headroom. Use labels in addition to colour, because floorplan palettes defeat many viewers.

## Questions

| Question | Be ready with |
|---|---|
| What does the vendor tool do now? | Its version and your result with it |
| How many seeds? | The spread plot |
| Does it scale to a larger part? | One data point, or "not tried" |
| What about the next family? | Which feature you rely on and whether it remains |
| Compile time? | Hours, with and without |
| Against a GPU this year? | System numbers and date |

## Output

```text
[FPGA talk] regular/brief · minutes <n, source>
[Picture] <floorplan/pipeline/slack>, region <what>
[Worked example] <size>
[Number said] <value, stage, seeds>
[Worse case] <shown>
[Take-home] architect / CAD / user: <three lines>
[Recorded run] yes/no
```

## Reverify each cycle

- Slot, presentation format by category, and presence rules.
