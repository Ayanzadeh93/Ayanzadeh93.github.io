---
name: pets-experiments
description: Use when designing PoPETs evaluation: privacy-relevant data, adaptive adversaries, base rates, differential privacy accounting, user studies, and cost in a real application. Does not approve ethics.
---

# PETS experiments

Use this to make evidence that survives both the cryptographer and the sociologist.

Call: https://petsymposium.org/cfp27.php

## Start from the table of who learns what

Each row needs evidence for "after". Choose the kind:

| Row says | Evidence |
|---|---|
| Learns nothing beyond x | Proof, with the functionality stated, and the implementation's difference from the proof |
| Learns less | Measured leakage under the best attack you can build |
| Cannot link | Attack in an open world at a realistic base rate |
| Bounded by ε | Accounting, checked by an independent tool, and an audit |
| Users can choose | Study with people who would |
| Complies | Argument with a lawyer's reading |

## Adaptive

Attack your own defence knowing it. Give the adversary the code, training data from the same distribution, and the parameter. Report budget: hours, queries, samples. A defence evaluated against the attack it was derived from has not been evaluated. If you cannot break it, describe what was attempted.

## Base rates

Attack success: precision at plausible prevalence, not only accuracy or AUC. True positive rate at a low false positive rate for membership inference. Per person or group, since averages hide who is exposed: report the worst decile.

## Differential privacy

Unit of privacy, neighbouring relation, δ relative to n, sampling scheme as **implemented** (shuffling is not Poisson sampling), composition across tuning runs, floating point. Give ε for the whole lifetime of the system in the application, not for one query. Show utility on what the application does.

## Data

Synthetic or non-relevant sets (MNIST, CIFAR, SVHN are named in the call): write the well-marked paragraph on extrapolation, with reasons which could be false. Better: one relevant data set, even if smaller. Data with people: legal basis, terms, consent, retention. Leaked data: usually do not.

## Cost where it is used

Bandwidth on mobile networks, battery, latency felt, server money per user and month, what happens with old devices and with loss of keys. Compare with the system without protection, not only with rivals.

## People

Recruit those concerned when claims are about them. Compensation, safety, right to stop, data minimization in your own study (a privacy paper which collects too much is remembered). Protocol in appendix, codebook, agreement or its tradition.

## Measurement

Crawls: vantage, consent banners state, bot detection, dates, sample of manual checks with error.

## Failure

Key loss, churn, abusive users, subpoena, a provider leaving. Abuse is a legitimate question in this community: what does moderation look like?

## Output

```text
[PETS evidence] rows of the table with evidence <n of n>
[Adaptive adversary] knows <x>, budget <x>, result <x>
[Base rate] <x>, precision <x>, worst decile <x>
[DP] unit, relation, delta, sampler, composition, lifetime epsilon
[Relevant data] <x> / extrapolation paragraph
[Cost in application] device, network, money
[People] concerned group <n>, minimized data
[Abuse and failure] <cases>
```

## Reverify each cycle

- Scope paragraph on data sets.
