---
name: eurosp-experiments
description: Use when designing or auditing evaluation for a EuroS&P paper: attacks, defences, measurements, ML security and user studies, with base rates and adaptive adversaries. Does not run experiments.
---

# EuroS&P experiments

## Per type, the thing reviewers test

| Paper type | Must show |
|---|---|
| Attack | Works under the stated model on real configurations; success rate with trials |
| Defence | Holds against an attacker who knows it; costs measured |
| Measurement | Sampling, coverage, error of the instrument |
| ML security or privacy | Adaptive evaluation, base rates, variance across seeds |
| Human study | Recruitment, instrument, analysis plan, approvals |
| SoK | Reproduced or re-examined claims, not only a table |

## Adaptive attacker checklist for a defence

1. Write what the attacker knows: all of the design, not the key.
2. List three ways to get around it that you would try if paid.
3. Try them and report the best.
4. State the cost to the attacker, not only success or failure.

A defence tested only against attacks published before it existed has not been tested.

## Base rates decide usability

With an invented detector catching 99 percent of attacks and raising false alarms on 1 percent of benign events, at one attack per 10,000 events:

```python
tpr, fpr, base = 0.99, 0.01, 1e-4
precision = tpr*base / (tpr*base + fpr*(1-base))
print(round(precision, 4))
```

The output is 0.0098: about one alert in a hundred is real. Report precision at a realistic rate, or say you do not know the rate.

## Measurement validity

- Vantage point: results from one country or cloud provider may differ elsewhere.
- Bot detection may serve your crawler different pages; compare a manual sample.
- Repeat on separate days and report what changed.
- Count failures and timeouts; do not silently drop them.

## ML specifics

Separate training, tuning and test data by time or source; give the access the attack assumes (labels only, scores, weights); report query counts; for privacy attacks on models, give true positive rates at low false positive rates rather than average accuracy alone.

## Performance claims

State hardware, workload, number of runs and spread. Include the worst case users will meet, not the mean of microbenchmarks.

## Human studies

Pre-state the main comparison, justify the sample size, report recruitment country and platform, and describe attention checks. Security behaviour in a role-play differs from behaviour with one's own accounts; say which you measured. Store identifiable responses apart from the analysis file and delete them on the schedule your consent form named.

## Safety of the experiment

Use your own accounts and devices, isolate malware, limit request rates, and never collect more personal data than the question needs. These feed the harms section that must be in the body.

## Output

```text
[Claims -> experiments] <pairs, gaps>
[Adaptive attempt] <what, result> / not applicable
[Base rate] <value, source>, precision <x>
[Harm controls] <list>
```

## Reverify each cycle

- Harm expectations and any evaluation guidance added.
