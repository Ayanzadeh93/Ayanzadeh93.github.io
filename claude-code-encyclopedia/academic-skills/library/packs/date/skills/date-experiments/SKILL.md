---
name: date-experiments
description: Use when designing DATE experiments for EDA algorithms, circuits, accelerators, test, or embedded systems. Sets seeds, corners, splits by design, and sign-off. Does not store results.
---

# DATE experiments

Use this before committing compute. All submissions need experimental results that support complete work.

Call: https://www.date-conference.com/call-for-papers

## EDA algorithms (D)

Public benchmark suites, whole. Largest size stated. Same netlist, library, constraints, floorplan, machine, threads. Seeds: five or more for stochastic steps, with the spread. Quality **and** run time, curves where effort can be varied. Failures counted: not routed, not converged, timed out. Then the proof in the flow: the step's gain measured **after** routing or sign-off, because gains at one step often vanish in the next.

## Learning in EDA

| Trap | Escape |
|---|---|
| Windows of the same design in train and test | Split by design, then by family |
| Labels from the tool that is being replaced | Count their cost |
| Accuracy of prediction | Quality of the result when used |
| Only small designs | Extrapolate by size |
| Model for one node | Second node or library |
| Language model writes RTL | Compiles < simulates < equivalent < synthesizes < closes timing < better than an engineer |

## Applications and architectures (A)

Post-layout or silicon or board. Full system with memory and I/O. The software baseline tuned. Accuracy loss for approximate designs on the real metric. Technology scaling avoided, or bounded both ways.

## Test and dependability (T)

Fault models and why. Sample size and confidence. Escapes and overkill. Test time, data volume, area. Real defects or silicon data if any. Aging: model with source. Security: leakage tests with number of traces, and attack attempts by others.

## Embedded (E)

Analysis proved, with assumptions. Generated task sets and real ones. Measurement against bound, and the gap. Interference sources on or off. Platform, clock, cache, RTOS. Overheads included. What happens on overload.

## Quantum and emerging

Simulator and device with date and calibration. Classical cost of compilation. Baseline compilers by version.

## Five plots for two pages

Main comparison (ratio dots by benchmark, sorted). Scaling. Ablation. The flow-level proof. The losing cases. Anything else is a sentence.

## Output

```text
[DATE evidence] <claim> -> <suite, stage> -> <figure>
[Seeds] <n>, spread <x> · [Failures] counted
[Flow-level gain] after <stage>: <x>
[Learning split] by design/family, label cost <x>, size extrapolated
[Guarantee] assumptions listed, gap to measurement <x>
[Losing cases] shown
```

## Reverify each cycle

- The sentence on completeness and experimental results.
