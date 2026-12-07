---
name: ipdps-experiments
description: Use when planning IPDPS evaluation: matching the machine model or testbed to the claim, scaling studies, load balance, energy or resilience metrics and sensitivity of conclusions. Does not execute.
---

# IPDPS experiments

## Match evidence to contribution type

| Contribution | Evidence a reviewer expects (judgment) |
|---|---|
| Algorithm with bounds | Proof, plus measurement showing the bound's term dominates in practice |
| Application scaling | Strong and weak scaling to the largest size you can reach, time to solution |
| Architecture idea | Validated simulator or hardware prototype, area and power if claimed |
| Runtime or compiler | Several programs, overhead on the ones it does not help |
| Measurement study | Controlled factors, repetition, and a finding that changes a decision |
| System software | Load pattern realism, tail behaviour, failure handling |

## Show the assumptions under stress

The call asks which conclusions are sensitive to assumptions. Turn that into experiments: vary latency or bandwidth, skew the input, change the process placement, double the problem size. A sensitivity panel is often the most convincing figure.

## Speedup is not enough

Report parallel efficiency and, where ranks idle, the load imbalance factor:

```text
imbalance = max_rank_time / mean_rank_time
efficiency(p) = T_ref * p_ref / (T_p * p)
serial fraction (Karp-Flatt) e = (1/S - 1/p) / (1 - 1/p)
```

A serial fraction that rises with p points to overhead growing with scale rather than an inherent sequential part.

```bash
python3 - <<'PY'
p_t = [(1, 812.0), (8, 118.0), (64, 21.5), (512, 7.9)]   # replace: (procs, seconds); these are made up
p0, t0 = p_t[0]
if p0 != 1: raise SystemExit("STOP: Karp-Flatt here needs a 1-process time")
for p, t in p_t[1:]:
    s = t0 / t
    print(f"p={p:4d} speedup={s:7.1f} eff={s/p:.2f} serial_frac={(1/s-1/p)/(1-1/p):.4f}")
PY
```

## Simulation

Say what the simulator models, what it ignores, and how far it was from real hardware on a case you checked. Report simulated and measured points with different markers.

## Fault, energy and accuracy claims

Resilience needs injected faults with a stated model. Energy needs a stated meter or counter, its sampling rate and what is included. Mixed or low precision needs error against a reference at the same problem size.

## Inputs

Pick inputs before tuning. Name collection and instance. If you drop instances that fail or time out, report how many and why.

## Distributed experiments

On cloud or edge testbeds record instance types, region, network setup and the date. Variability between days can exceed your effect, so interleave the systems under comparison instead of running one on Monday and the other on Friday.

## Fit to ten pages

Each figure should answer one question stated in its caption. If two figures answer the same one, keep the harder test.

## Output

```text
[Contribution type] <type> · [Required evidence] present / missing <x>
[Sensitivity] <factors varied>
[Scale] <min..max processes or devices>
[Excluded inputs] <n, reason>
```

## Reverify each cycle

- Review criteria and any new evaluation expectations in the call.
