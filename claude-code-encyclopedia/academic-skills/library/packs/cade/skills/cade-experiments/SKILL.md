---
name: cade-experiments
description: Use when evaluating a prover or decision procedure for CADE: standard problem libraries, fixed limits, strategy fairness, uniquely solved problems and ablations. Does not write results.
---

# CADE experiments

## Problem sets

Use the library of your logic, TPTP for first and higher order, SMT-LIB for theories, and state the release. Define the selection rule: logic, status, rating range or division. Write the rule before running.

## Limits

Report wall-clock or CPU limit, memory limit, cores, and machine. Use the same for every system. A tool such as BenchExec or StarExec-style wrappers keeps limits honest.

## Strategy fairness

Portfolio modes hide where gains come from. Compare single strategies with your technique on and off, then portfolios. If you tuned strategies on the benchmark set, hold out a part.

## What to report

| Measure | Why |
|---|---|
| Solved, split by satisfiable and unsatisfiable | Direction of the gain |
| Uniquely solved and lost | Complementarity |
| Time on commonly solved | Overhead |
| Cactus or scatter plot | Distribution |
| Proofs or models checked | Soundness |

## Check answers

```bash
# results.csv: problem,expected,got   (expected from the library status line)
[ -s results.csv ] || { echo "STOP: results.csv missing or empty"; exit 1; }
awk -F, 'NR>1 && ($2=="Theorem"||$2=="Unsatisfiable") && ($3=="Satisfiable"||$3=="CounterSatisfiable"){print "UNSOUND?",$1; b++}
         NR>1 && ($2=="Satisfiable"||$2=="CounterSatisfiable") && ($3=="Theorem"||$3=="Unsatisfiable"){print "UNSOUND?",$1; b++}
         END{print NR-1, "rows,", b+0, "contradictions"}' results.csv
```

Any contradiction stops the submission until explained.

## A worked ablation table

| Configuration | Solved | Gained | Lost |
|---|---|---|---|
| baseline | b | 0 | 0 |
| + technique, no heuristic | | | |
| + technique, heuristic | | | |
| portfolio without / with | | | |

Fill it from logs. Gains and losses are against the baseline row, computed per problem and not as a difference of totals.

```bash
# base.txt and new.txt: one solved problem name per line
for f in base.txt new.txt; do [ -s "$f" ] || { echo "STOP: $f missing or empty"; exit 1; }; done
echo "gained: $(comm -13 <(sort -u base.txt) <(sort -u new.txt) | wc -l)"
echo "lost:   $(comm -23 <(sort -u base.txt) <(sort -u new.txt) | wc -l)"
```

## Time limits

Show how the gain changes with the limit. A technique that helps at 1 s and hurts at 300 s has a story that should be told, not hidden.

## Output

```text
[Set] library, release, selection rule, n
[Limits] time, memory, machine
[Gain] +<n> / -<n>, unique <n>
[Soundness check] clean / <problems>
```

## Theory papers

If there is no implementation, give worked derivations, state complexity, and say what an implementation would need. Do not add a token experiment to look practical.

## Reverify each cycle

- Library releases and competition conventions.
