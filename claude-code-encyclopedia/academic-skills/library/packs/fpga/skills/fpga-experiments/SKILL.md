---
name: fpga-experiments
description: Use when planning FPGA evaluation, whether CAD, architecture, accelerator, HLS, or AI-assisted design. Sets seeds, stages, boards, and GPU comparisons. Does not keep the logs.
---

# FPGA experiments

Use this to design runs you can afford and defend.

Call: https://www.isfpga.org/call-for-papers/

## CAD and architecture

- Use a public suite whole. If some circuits fail, list them. A geometric mean over survivors is biased.
- Vary the random seed in placement. Five is a usual minimum. Report spread, since differences of 2% drown in it.
- Sweep the knob that trades quality for time and draw the curve for both tools. Points can be arranged. Curves cannot.
- For an architecture: several channel widths, array sizes, and a fabric larger than your largest design. Include designs that get worse.
- Check the timing and area models against a commercial part or a layout where you can.
- Ablate: new block, new mapper, and both.

## Accelerators

Build the whole system once. Kernel numbers are for the ablation and system numbers are for the claim. Include transfer, host time, and memory stalls. Run long enough for the clock and temperature to settle. Verify outputs against software bit for bit, or state the tolerance.

Compare with a GPU and CPU the way their users would run them: current library, mixed precision, compiled graph, best batch within the latency budget. Show two charts, equal latency and equal batch. Measure power on both sides by the same class of instrument. Board power beside a chip estimate is not a comparison.

## HLS and languages

Quality against hand RTL on the same device, plus time and lines to get there, by someone other than the author if you claim ease. Report the cases that needed pragmas, and how many tries. Give compile time.

## AI that writes hardware

| Level | What it shows |
|---|---|
| Parses | Nothing |
| Simulates with the author's test | Little |
| Passes hidden tests | Function |
| Formally equivalent | Function, strongly |
| Routes at target clock | Usable |
| Area and timing against an engineer | Worth using |

Report all levels reached. Check whether benchmark solutions are public and could have been trained on. State model, date, prompts, samples, and total cost, including failed ones.

## Reliability and security

Faults: how injected, how many, which bits, cross-section or rate, and confidence. Side channels: traces, setup photo, and a null test on random data.

## Short paper

Pick one figure that carries the claim and spend the runs there: more seeds, a second device, an honest failure. Six pages with one solid result beats six with five thin ones.

## Output

```text
[FPGA evidence] <claim> -> <experiment> -> <figure>
[Suite] <name>, circuits run <n of n>, failures listed yes/no
[Seeds] <n>, spread <x> vs gain <y>
[Stage] synthesis / route / board
[System numbers] transfer, host, memory included: yes/no
[GPU-CPU] library, precision, batch, power method: <ok or open>
[Worse on] <designs>
```

## Reverify each cycle

- The application wording in the topic list, which sets the bar.
