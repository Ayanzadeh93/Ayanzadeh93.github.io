---
name: sc-experiments
description: Use when designing the evaluation for an SC paper: strong and weak scaling, tuned baselines, repetitions on a shared machine, time-to-solution, and a roofline or breakdown that explains the numbers. Does not run jobs.
---

# SC experiments

## Decide the claim, then the sweep

| Claim | Minimum evidence (judgment, not an SC rule) |
|---|---|
| Faster time to solution | Same accuracy target for all codes, end-to-end wall time |
| Scales better | Strong and weak curves, efficiency against a stated base |
| Uses less memory or I/O | Peak measured, not estimated; effect on runtime |
| Portable | At least two architectures with the same source and stated tuning |
| Model predicts performance | Held-out configurations and the error distribution |

## Repetition on a shared machine

Network and file system interference make single runs unreliable. Repeat each point, report median and a spread, say how many repetitions and whether they ran in different allocations. If one point is bimodal, show both modes and look for the cause; node placement is a common one.

## A summary script that refuses thin data

```bash
CSV=runs.csv   # columns: config,nodes,rep,seconds
[ -r "$CSV" ] || { echo "STOP: cannot read $CSV"; exit 1; }
python3 - "$CSV" <<'PY'
import csv, sys, statistics as st, collections
g = collections.defaultdict(list)
for r in csv.DictReader(open(sys.argv[1])):
    g[(r["config"], int(r["nodes"]))].append(float(r["seconds"]))
if not g: sys.exit("STOP: no rows")
base = {}
for (c, n), v in sorted(g.items()):
    m = st.median(v); base.setdefault(c, (n, m))
    n0, m0 = base[c]
    eff = (m0 * n0) / (m * n)
    flag = "  TOO FEW REPS" if len(v) < 5 else ""
    print(f"{c:12s} n={n:5d} median={m:9.2f}s min={min(v):.2f} max={max(v):.2f} strong_eff={eff:.2f}{flag}")
PY
```

The efficiency column assumes strong scaling. For weak scaling use the ratio of base time to current time. Five repetitions is a floor chosen here, not a venue requirement.

## Baselines

Give the baseline the same compiler generation, the same math library, pinned processes and the same effort at tuning. Record what you tried. A reviewer who maintains that baseline may be one of your three or four.

## Explain, do not only report

Add a time breakdown (compute, communication, synchronisation, I/O) at the smallest and largest scale. For kernels, place them on a roofline with measured, not datasheet, bandwidth. If speedup comes from lower precision, show the error alongside it.

## When the large machine is not available

A single-node or small-cluster study can stand if the paper argues what changes with scale and what does not. A simulator or model may extend the range when it is validated against the sizes you did measure; draw the validated region and the extrapolated region differently.

## Reporting habits that cost trust

- Speedup against a one-core version of your own code.
- Setup or data movement excluded from one side only.
- "Up to" numbers with no median.
- Problem size that shrinks as the baseline starts to win.

## Output

```text
[Claim] <one> · [Evidence present] <list>
[Scaling] strong <range>, weak <range>
[Repetitions] <n>, spread shown yes/no
[Baseline tuning] documented yes/no
[Gap] <most likely reviewer request>
```

## Reverify each cycle

- Reviewing criteria, if SC publishes them with the submission form.
