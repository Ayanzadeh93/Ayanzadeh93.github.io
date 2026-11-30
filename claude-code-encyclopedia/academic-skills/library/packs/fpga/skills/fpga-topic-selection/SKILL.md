---
name: fpga-topic-selection
description: Use when deciding whether a hardware paper fits FPGA, as long, short, or industry track. Tests what the fabric contributes. Does not check the PDF or write a rebuttal.
---

# FPGA topic selection

Use this before opening the synthesis tool for the paper.

Call: https://www.isfpga.org/call-for-papers/

## What the fabric does in your paper

The International Symposium on Field-Programmable Gate Arrays asks for architecture, circuits, CAD, high-level tools, compute engines, applications, and AI on or for spatial devices. The 2027 scope names CGRAs, NPUs, AI Engines, and dataflow fabrics beside FPGAs.

Place yourself on one line:

| Your contribution changes | The reader learns | Weakest version |
|---|---|---|
| The fabric | Which block, route, or cell to build | A block that helps one netlist |
| The circuit | Area, delay, power, yield of a structure | Schematic numbers at one corner |
| The CAD step | A better algorithm or a better cost model | Tuning of an open tool's options |
| The abstraction | How to describe hardware with less pain | Syntax over an existing HLS tool |
| The engine | An overlay or programmable accelerator | One network, fixed forever |
| The application | What these devices can do that others cannot | A kernel ported from a GPU |
| The AI model | Better design or programming of devices | Code generation scored by compiling |

For an application the call sets a bar in words: state of the art, or a unique capability, or a significant improvement over alternatives such as CPU and GPU, or a study that leads to better CAD or architecture. Write down which one. "It runs on an FPGA" is none of them.

## Remove the board

Imagine the same datapath as an ASIC. If the insight survives without loss, ask whether ISCA, MICRO, or HPCA wants it. If it disappears because it depended on LUT structure, DSP cascades, block RAM ports, partial reconfiguration, routing, or an AI Engine array, you are at the right desk. Say that dependency on page 1.

## Long, short, industry

A long paper (10 pages) gets a regular presentation. A short one (6) gets a brief one. Reviewers do not move a paper between the two. A short paper is one mechanism measured well. A long paper that shows one mechanism looks thin beside its peers.

Industry track: papers that cannot hide the affiliation or product, cannot share proprietary details, or cannot compare with academic work. First author and most authors must be from industry. Academic research with an industry co-author goes to the regular track, and marketing goes nowhere. Page: https://www.isfpga.org/call-for-papers-industry-track/

## Nearby

FCCM and FPL share this community. DAC, ICCAD, and DATE take CAD without a fabric. FPT and TRETS take longer or later versions. Choose FPGA for the claim that would interest the people who design the devices.

## Output

```text
[FPGA fit] long / short / industry / elsewhere: <venue>
[Changes] fabric / circuit / CAD / abstraction / engine / application / AI
[Depends on] <device feature>, stated on page 1: yes/no
[Application bar] state of the art / unique / better than CPU-GPU / teaches CAD or architecture
[Poster outcome acceptable?] yes/no
```

## Reverify each cycle

- Scope list, categories, and industry eligibility.
