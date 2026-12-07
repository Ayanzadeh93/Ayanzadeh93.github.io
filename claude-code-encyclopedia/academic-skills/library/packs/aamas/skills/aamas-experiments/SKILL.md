---
name: aamas-experiments
description: Use when designing or auditing evaluation for an AAMAS paper: opponents, population sizes, seeds, game and simulation baselines, LLM agent runs, user studies and statistics. Does not run code.
---

# AAMAS experiments

## Start from the claim

| Claim | Minimum evidence a careful reviewer wants |
|---|---|
| Learns better cooperation | held-out partners it never trained with, not only self-play |
| Beats an adversary | several adversary types including one trained against your method |
| Scales to many agents | a sweep over population size with runtime and quality |
| Mechanism resists manipulation | proof, or a stated search for profitable deviations |
| Simulation explains a social pattern | calibration, sensitivity analysis, comparison with data |
| Planner is faster | solved instances and time at a common cutoff |
| People trust the agent more | a user study with a planned analysis |

## Multiagent learning pitfalls

- Self-play return can rise while the policy stays brittle. Report cross-play between independently trained seeds.
- Reward sharing, parameter sharing and centralised critics change the problem. Give baselines the same privileges or say who has less information.
- In general-sum games, mean team reward hides exploitation. Report per-agent returns and a welfare or fairness measure.
- Tune baselines with the same budget as your method and state the budget.

## Reporting variation

Report the number of independent seeds, what varies between them, and an interval, for example a bootstrap 95 percent interval over seeds. Episodes within one training run are not independent replications. Ten seeds with intervals usually persuade more than three seeds with a bold number.

## Simulation studies

Agent-based modelling reviewers look for a statement of what the model is for, which behaviours were put in by hand and which appeared, runs across the parameter ranges, and a check against something outside the model. A single trajectory plot is an illustration, not a result.

## LLM-based agents

- Pin model name and version, decoding settings, and the date of API runs.
- Count the cost: calls, tokens, wall time per episode.
- Compare with a single-agent baseline given the same total token budget. Many multiagent gains vanish there.
- Add a non-LLM baseline where the task has a classical solver.
- Separate prompt development tasks from reported tasks.

## People in the loop

Say how participants were recruited and paid, the design, the primary measure fixed in advance, the test used and effect sizes. Mention ethics review as your institution requires; the AAMAS pages read on 2026-12-07 do not state a separate human-subjects rule, and the code of conduct covers professional behaviour.

## Worked matrix, with illustrative sizes

```text
methods 4 x population sizes 3 x environments 3 x seeds 10 = 360 runs
at 5 GPU hours each = 1800 GPU hours
cross-play on final policies: 10 x 10 pairs per method per setting
```

If that does not fit, cut environments before seeds and say so. Decide the matrix before looking at results.

## Output

```text
[Claim -> evidence] <claim>: <experiment>, present / missing
[Opponents or partners] seen <list>, held out <list>
[Replication] seeds <n>, interval <type>
[Budget parity] yes / no
[Interaction ablation] <description>
```

## Reverify each cycle

- Any new checklist or reporting requirement on the submission form.
