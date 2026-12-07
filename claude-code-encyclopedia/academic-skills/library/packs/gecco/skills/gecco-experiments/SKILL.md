---
name: gecco-experiments
description: Use when designing GECCO benchmark studies: instance selection, evaluation budgets, tuning fairness, independent runs, non-parametric statistics and effect sizes. Does not write results.
---

# GECCO experiments

Stochastic search needs a protocol fixed before the final runs.

## Benchmarks

Use a recognised suite for your class and say why it tests your hypothesis: for continuous problems the COCO platform or a CEC suite, for pseudo-Boolean problems IOHprofiler functions, for genetic programming current regression and program synthesis suites, for combinatorial problems public instance libraries. Avoid suites whose optima sit at the centre if your operator drifts there. Shift and rotate.

## Fairness

| Item | Rule |
|---|---|
| Budget | Same number of fitness evaluations, including those used by surrogates or restarts |
| Tuning | Same tuning effort for every method, on instances not used for testing |
| Implementation | Use authors' code or a maintained library and record version |
| Random baseline | Include random search or a simple (1+1) method |

## Runs and statistics

Use enough independent runs to detect the effect you claim. Report median and spread, or expected running time to targets. Use rank-based tests, correct for multiple comparisons, and report an effect size such as Vargha-Delaney A12. Show convergence over evaluations, not only the final value.

## Ablation

Remove each component alone. If the method only works with all of them, say so.

## Scaling

Vary dimension or instance size and show how the evaluations needed grow.

## Real-world papers

Describe the constraint handling, the current practice you compare with, and whether anyone used the solutions.

## Theory papers

State the model, the bound and its tightness, and keep full proofs in the supplement with a proof idea in the paper.

## A minimal statistical script

```bash
# results.csv columns: problem,algorithm,seed,value (lower is better); compares ours with base
command -v python3 >/dev/null || { echo "STOP: python3 missing"; exit 1; }
[ -s results.csv ] || { echo "STOP: results.csv missing or empty"; exit 1; }
python3 - <<'PY'
import csv, itertools, collections
d = collections.defaultdict(list)
for r in csv.DictReader(open('results.csv')):
    d[(r['problem'], r['algorithm'])].append(float(r['value']))
probs = sorted({p for p, _ in d})
for p in probs:
    a, b = d.get((p, 'ours')), d.get((p, 'base'))
    if not a or not b: print(p, 'MISSING runs'); continue
    a12 = sum((x < y) + 0.5 * (x == y) for x, y in itertools.product(a, b)) / (len(a) * len(b))
    print(f'{p}: n={len(a)}/{len(b)} A12={a12:.2f}')
PY
```

A12 is the chance that a run of ours beats a run of the base. Add the rank test and Holm correction with your statistics library.

## Targets instead of final values

Report how many runs reach each target precision and after how many evaluations. It shows speed and reliability separately.

## Output

```text
[Protocol] suite, dims, budget, runs, tests
[Baselines] <list with versions>
[Tuning] <method, budget, instances>
[Threats] <3>
```

## Reverify each cycle

- Track-specific expectations.
