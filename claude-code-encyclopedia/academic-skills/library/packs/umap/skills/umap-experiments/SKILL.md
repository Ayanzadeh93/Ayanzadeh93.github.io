---
name: umap-experiments
description: Use when planning UMAP evaluations: offline tests, user studies, longitudinal and field work, simulated users with validation, subgroup effects and appropriate statistics. Does not run studies.
---

# UMAP experiments

## Pick the evaluation from the claim

| Claim | Evidence that fits |
|---|---|
| The model infers X accurately | held-out prediction against ground truth you can defend |
| Adaptation helps users | controlled comparison with real users |
| The benefit lasts | repeated sessions or a longitudinal log |
| Users understand and control it | tasks that require correcting the model, plus measures |
| It is fair | outcomes broken down by group, with group sizes |
| Simulation can stand in | agreement between simulated and human behaviour |

The 2027 topics name longitudinal and interactive evaluation, validation of automated and simulation-based assessment, and differential impact across populations.

## Offline evaluation without self-deception

- Split by time when the system would predict the future.
- State how candidate items are chosen; sampled negatives change rankings.
- Report cold-start users separately.
- Compare against popularity and a well-tuned simple method.
- Give per-user variability, not only the mean.

## User studies

Fix the design before recruiting: within or between subjects, conditions, tasks, primary measure, sample size and why. Counterbalance order in within-subject designs. Use validated scales where they exist, report their reliability on your sample and do not rewrite items silently.

```r
# illustrative power check, between subjects, two conditions
power.t.test(delta = 0.5, sd = 1, power = 0.80, sig.level = 0.05)$n  # about 64 per arm
```

A half standard deviation is a placeholder; justify your own effect size.

## Perceived versus actual

Report both if you can: whether people said recommendations were better and whether they chose, learned or completed more. When they diverge, that is a finding.

## Repeated measures

Interactions from one person are correlated. Use mixed models or aggregate per participant before testing.

```text
outcome ~ condition * session + (1 + session | participant) + (1 | item)
```

## Simulated and LLM-generated users

State the generator, prompt and persona source. Compare distributions of choices or ratings with a human sample on the same tasks, report where they differ, and do not let the simulator both train and judge the same system without saying so. Because such tools are part of the research process here, describe them in the methods section.

## Who was left out

Report participant demographics relevant to the claim, recruitment channel and exclusions. A crowd-sourced English-speaking sample supports claims about that sample.

## Pre-submission checks

- Does every research question have one analysis and one answer?
- Are exclusions decided by rules written before looking?
- Is every p value accompanied by an effect size and interval?

## Output

```text
[Claim -> design] <pairs>
[Primary measure] <name>, sample <n> because <reason>
[Dependence] handled by <method>
[Subgroups] reported yes / no
[Simulator validation] <evidence or not used>
```

## Reverify each cycle

- Evaluation topics and reviewing criteria.
