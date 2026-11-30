---
name: acsac-experiments
description: Use when designing ACSAC evaluation for tools, attacks, measurements, or reproductions in realistic settings. Counts operator cost and false alarms. Does not package artifacts.
---

# ACSAC experiments

Use this to plan evidence of usefulness.

Call: https://www.acsac.org/2026/submissions/papers/

## Realistic first, controlled second

Controlled experiments explain. Realistic ones persuade here. Aim for one of each per claim.

| Setting | Gives | Watch |
|---|---|---|
| Production or shadow deployment | False alarms, workload, surprises | Permission, privacy, duration |
| Real corpora (apps, firmware, traffic) | Scale | Sampling and age |
| Public exploits and CVEs | Known truth | Selection, configuration effort |
| Red team | Adaptation | Skill, time, independence |
| Testbed | Cause | Artificial load |
| Simulation | Range | Assumptions |

## Tools and defences

Attacks that the tool's author did not choose. Adaptive attacks with knowledge of it. False alarms per person and day at the real base rate. Compatibility: which programs broke, all of them. Cost in build, run, memory, people. Comparison with the built-in alternative, configured by someone who likes it. Ablation of each part. Behaviour on update and failure: does it fail open?

## Attacks

Prerequisites checked in the wild (how many systems meet them?). Reliability over time. Deployed protections on. Detection by standard tools. Mitigation tried.

## Measurement

Frame, sampling, dates, validation by hand, owners' view where possible, longitudinal point.

## Operators

Measure, do not assume: time to triage with and without, errors made, interviews coded by two. Five analysts in depth may outweigh fifty students.

## Agentic systems (the 2026 theme)

Permissions as deployed. Attack success by external effect. Multi-step. Benign task utility under defence. Cost per task. Logs an overseer could use.

## R+R

Decide for each numbered claim: reproducibility (other team, same setup, artifact reuse) or replicability (other team, other setup, re-implementation). Then the extension: newer systems, other data, another adversary, parameter ranges the original did not try, what practitioners face. Report for each claim: holds, holds if, does not, untestable. With intervals and not a verdict from one run. Give your own faults a chance: try with the authors' help before declaring a failure.

## Cost to the attacker

Applied papers are read by people who price risk. For an attack give money, time, skill, access, and chance of being noticed, each with a source. For a defence give the same numbers **after** it is installed. "Raises the attacker's cost from two hours and a browser to a week and a stolen certificate" is a result that an operator can use, even when the attack stays possible.

## Failing safely

Pull the plug on your own system: disk full, update half done, rule file corrupt, clock wrong, model endpoint down, licence expired. Say for each whether it fails open or closed, who notices, and how long it takes to return. One table, a day's work, and rarely seen.

## Negative results

Show that the instrument could have seen the effect: plant a known one and find it. State the smallest effect that you would have detected. Then the null result informs people who were about to try the same.

## Output

```text
[ACSAC evidence] claim -> realistic <x> + controlled <x>
[Adversary] adaptive, independent: <who>
[False alarms] <per person per day>, base rate <x>
[Broke] <list of incompatible things>
[Built-in alternative] configured by <x>, result <x>
[R+R claims] holds <n>, holds if <n>, not <n>, untestable <n>; extension <x>
[Operator measured] <n people, time, errors>
```

## Reverify each cycle

- Evaluation criteria and the hard topic.
