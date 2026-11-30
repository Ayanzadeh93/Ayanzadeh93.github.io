---
name: icfp-experiments
description: Use when choosing ICFP evidence: proofs, laws tested, benchmarks of lazy and collected languages, ports, classroom data, and anecdotes made solid. Follows the SIGPLAN guidelines. Does not mechanize.
---

# ICFP experiments

Use this to match evidence with promise.

Call: https://icfp27.sigplan.org/track/icfp-2027-icfp-papers

## Evidence by claim

| Claim | Evidence | Frequent gap |
|---|---|---|
| Law holds | Calculation or mechanization | Bottom, laziness, side conditions |
| Sound | Proof about a calculus | Distance to the implementation |
| Faster | Benchmarks | Wrong strictness in the rival |
| Fewer annotations | Port of other people's code | Only own examples |
| Readable | Show both versions to people | Your own taste |
| Teaches well | Cohort, task | No comparison |
| Scales | Largest use, compile time | Type checker time left out |

The call strongly encourages the SIGPLAN guidelines for empirical evaluation.

## Test laws before proving

Property-based tests with the counterexample search turned on size and laziness: partial inputs, infinite structures, exceptions. Ten minutes of testing has ended many proofs. Report that you did it, as evidence for definitions and not for theorems.

## Benchmarks for functional languages

Garbage collector settings and heap size for all, with residency and allocation beside time. Warm-up for managed runtimes. Forced results: say how evaluation to normal form was ensured. Optimization flags, inlining pragmas, specialization: the rival gets the same care. Read the intermediate code of both for the headline example and say what differs. Compare with the imperative version written by somebody who likes it.

Compile time and size of generated code. Type inference on the largest module. Asymptotics: measure on sizes over three orders of magnitude, together with the argument.

## Proof evidence

Sizes of statement and proof apart. Axioms. Time to check. What the proof assistant forced you to change. Alternative encodings tried and abandoned: readers learn more from that than from lines.

If tools wrote proofs: which parts, what was verified by the kernel (the proof) and what cannot be (the **statement** and definitions). Say who read the statements.

## Ports

Take a library by others. List every change. Include one that could not be ported and why. Report what its authors say if they agree.

## Education

Approval, cohort, earlier knowledge, task, comparison, drop-outs. A single course supports an experience report.

## Experience

Single person or group, months, size, what was measured before. Retell failures with dates. Explain what you did to gather as much evidence as possible: tickets, commits, interviews, times.

## Pearl

None. But every program runs, and the reader can type it.

## Output

```text
[ICFP evidence] claims <n> with gap checked <n>
[Laws tested] partial, infinite, exceptional inputs: counterexamples <n>
[Benchmarks] heap, residency, forcing, flags equal, core read
[Proofs] axioms, statement read by <who>, abandoned encodings <n>
[Port] changes <n>, could not <x>
[Experience] group <n>, months <n>, sources <list>
```

## Reverify each cycle

- Link to the empirical guidelines and proof policy.
