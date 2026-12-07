---
name: iccad-experiments
description: Use when evaluating a CAD method for ICCAD: public benchmarks, technology setup, fair tool settings, QoR trade-off tables, runtime accounting and train-test splits for learned methods. Does not run tools.
---

# ICCAD experiments

## Benchmarks a reviewer can name

Use public suites for your problem, such as ISCAS or EPFL circuits for logic synthesis, ISPD contest sets for placement and routing, or the hardware verification competition set for model checking. State the version and any modification. Add industrial or large designs when you can, but never only unnamed ones.

## The setup block

Print it in the paper: tool names and versions, commands or key options, library and node, corner, clock constraint, utilisation, machine, threads. Without this a 3 percent difference means nothing.

## Fair baselines

- Same constraints and effort level for both flows.
- Baseline tuned as its authors would, not at defaults chosen to lose.
- If yours runs a parameter search, give the baseline the same wall time.

## The table

| Design | Cells | WL base | WL ours | TNS base | TNS ours | Time base | Time ours |
|---|---|---|---|---|---|---|---|

Report every design, including the losses. Summarise ratios with a geometric mean.

```bash
CSV=qor.csv   # design,metric,base,ours   (lower is better, positive values)
[ -r "$CSV" ] || { echo "STOP: cannot read $CSV"; exit 1; }
python3 - "$CSV" <<'PY'
import csv, sys, math, collections
g = collections.defaultdict(list)
for r in csv.DictReader(open(sys.argv[1])):
    b, o = float(r["base"]), float(r["ours"])
    if b <= 0 or o <= 0:
        print("skip non-positive:", r["design"], r["metric"]); continue
    g[r["metric"]].append((o / b, r["design"]))
if not g: sys.exit("STOP: no usable rows")
for m, v in g.items():
    gm = math.exp(sum(math.log(x) for x, _ in v) / len(v))
    w = max(v)
    print(f"{m}: geomean ratio {gm:.3f} over {len(v)}; worst {w[1]} {w[0]:.3f}")
PY
```

Slack values are zero or negative, so compare them as differences, not ratios.

## Learned methods

Split by design family, not by sample, so that variants of one circuit are not on both sides. Count training and data generation time, and say after how many uses it pays back. Report seeds. For LLM-based flows record model name, version or date, temperature, number of attempts and how a pass was decided; checking by simulation alone should be called that.

## Verification and security claims

A verification method reports solved instances under a time and memory limit. An attack or defence states the threat model, what the adversary knows, and the overhead in area, delay and power.

## Ablation and sensitivity

Turn each component off in turn on the same designs. Then vary the one setting a skeptic would suspect, for example the weight in your cost function or the clock target. A gain that exists only at one value of that setting should be reported as such.

## When a run fails

Unroutable designs, timeouts and memory exhaustion are outcomes. Give them their own symbol in the table, say which flow failed, and do not compute a mean over only the designs your method happens to finish without saying so.

## Output

```text
[Suites] <names, versions>
[Setup block] complete: yes/no
[Geomean] <metric ratios>; losses on <designs>
[Learned] split by <unit>, training cost reported: yes/no
```

## Reverify each cycle

- Any evaluation guidance in the new call; benchmark versions.
