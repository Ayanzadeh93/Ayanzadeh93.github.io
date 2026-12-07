---
name: raid-experiments
description: Use when designing or auditing the evaluation of a RAID submission: detectors, defences, attacks or measurement, with base rates, adaptive attackers and ground truth. Advises on evidence. Does not run it.
---

# RAID experiments

## What the community says it values

RAID describes itself as emphasising sound experimental methods and measurement. The call also expects enough detail to support reproducibility. Both are reviewer lenses.

Source: https://raid2026.org/

## Detector evaluation

| Question | Needed |
|---|---|
| How often does it cry wolf? | Alerts per day at deployment volume, not only a rate |
| Does it work on tomorrow's traffic? | Train on earlier time, test on later |
| Is the data realistic? | Source, age, known labelling errors |
| Can the attacker adapt? | At least one attack built with knowledge of the method |
| What does it cost? | Latency, memory, analyst time |

## Base rates, worked

Numbers invented for illustration. A detector has 99 per cent recall and a 0.1 per cent false positive rate. A host emits 1,000,000 events a day, of which 10 are malicious. It raises about 10 true alerts and 1,000 false ones: precision near 1 per cent. The same tool tested on a balanced set looks almost perfect. Report the first view.

## Leakage traps

- Random splits across time or across variants of one malware family.
- Features that encode the capture setup, such as an attacker subnet.
- Hyperparameters tuned on test data.
- Duplicate samples on both sides.

Run a sanity check: train on the suspicious feature alone. If it nearly solves the task, your dataset is the finding.

## Attack evaluation

State software versions, configuration and whether defaults suffice. Report success rate over repeated trials, time and resources needed, and what fails. Show the effect of existing mitigations turned on. Run only against systems you own or are authorised to test.

## Defence evaluation

Show security (which attacks stop, including variants), compatibility (what legitimate behaviour breaks) and performance (macro workloads as well as microbenchmarks). Report spread over runs.

## Measurement studies

Define the population before the sample. Report vantage points, dates, coverage losses and how bias could move the result. Validate classification by hand on a random sample and give the error.

## Ablation and baselines

Remove each component and show what it was worth. Give baselines the same tuning effort and the same data split, and say how much tuning that was.

## Ethics of the experiment itself

Scans, crawls and honeypots affect others. Rate limit, identify your scanner where this does not undermine the blind review, provide opt-out, and store personal data minimally. The call requires discussion of IRB approval or waiver for human-derived data.

## Output

```text
[Claim -> test] <pairs>
[Deployment view] alerts per day / precision at base rate
[Time split] yes / no
[Adaptive attacker] <what was tried>
[Leakage checks] <done>
[Missing experiment] <the one to run before submitting>
```

## Reverify each cycle

- Criteria wording and any new data requirements.
