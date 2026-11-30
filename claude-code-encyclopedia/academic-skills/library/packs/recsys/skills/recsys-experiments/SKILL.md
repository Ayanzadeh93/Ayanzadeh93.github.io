---
name: recsys-experiments
description: Use when designing RecSys offline tests, user studies, A/B tests, simulations, or reproductions. Protects against leakage, untuned baselines, and mismatched claims. Does not write them up.
---

# RecSys experiments

Use this to plan evidence that fits the claim.

Call: https://recsys.acm.org/recsys26/call/

## Offline

**Split by time, globally.** Leave-last-out per user lets a model learn from other people's future. If you must use it, show that the conclusion also holds with a global split.

**Rank everything.** If the catalogue is too large, say how candidates were drawn and show that the order of methods does not depend on it.

**Budget.** Same number of trials, same search method, validation only. Publish ranges and best values for all.

**Report** accuracy at two cut-offs, coverage or exposure, results for new users and new items, training and inference cost, and energy if you claim efficiency. Intervals across users, not only across seeds.

**Datasets.** At least two kinds of feedback. Say what filtering removed: 10-core can drop nearly all the people your claim is about.

**Counterfactual.** State the logging policy or how it was estimated, and show variance and overlap.

## With people

A question, hypotheses, conditions, and a power calculation before recruiting. Randomize, counterbalance, and include a sensible control, such as a popular list. Validated scales. Behaviour beside opinion. Pre-register, and link it anonymously.

| Trap | Escape |
|---|---|
| Asking whether a list is diverse | Ask what they would do |
| Crowd workers with no taste at stake | Let them choose something real |
| Novelty effect | A second session |
| Many scales, one significant | One primary outcome |

## A/B

Unit of randomization, duration, traffic share, primary and guardrail metrics, interference between arms (shared inventory, social effects), and what was launched. Percent changes may hide absolute values if confidential, but not intervals.

## Simulation and generated users

Calibrate on held-out behaviour, vary the assumption that drives your result, and find where the conclusion turns over. A language model playing a user has read reviews of the items: test for recall.

## Reproduction

Choose a result that others rely upon. Reproduce in the original setting, then change one thing that practice would change. Say what you learned about the method's range. Contact with the original authors is fine, but authorship by them is not.

## Harm

Break results by group of users and of providers. Show the group that lost.

## Output

```text
[RecSys evidence] <claim> -> <kind> -> <table or figure>
[Split] global time / other, robustness shown: yes/no
[Candidates] full / sampled, order stable: yes/no
[Trials] <n> each, ranges published
[Study] pre-registered <anonymous link>, power <x>, control <x>
[A/B] unit, days, guardrails, interference: <ok>
[Lost by] <users, providers, items>
```

## Reverify each cycle

- The call's sentence on aligning evaluation and its research ethics rule.
