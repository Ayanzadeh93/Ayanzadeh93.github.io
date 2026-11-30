---
name: wsdm-experiments
description: Use when planning WSDM evaluation over collections, logs, graphs, recommenders, or agents. Matches the design to bias in Web data. Does not archive results.
---

# WSDM experiments

Use this to choose tests that survive a reader who knows how Web data lie.

Call: https://www.wsdm-conference.org/2027/cffp.html

The call encourages public test collections and state-of-the-art baselines where appropriate. Pair private evidence with a public one.

## Search and ranking

Lexical baseline tuned (both parameters), a strong dense one, a reranker, and the previous best. Same candidates. Report pooled judgments and the share of unjudged documents in each system's top ten. Paired test over queries with correction for many systems. Show the queries that got worse, grouped.

## Click and log data

A click is a joint result of position, display, trust, and interest. Say which you model. Use interleaving or randomization if you have traffic, and counterfactual estimators with their variance if you do not. Split by time. Remove bots by a rule stated beforehand, and say what share it removed.

## Recommendation

Global time split, full ranking against all items, popularity and neighbourhood baselines with the same tuning trials. Cold users and items as their own rows. Add one measure that is not accuracy: coverage, exposure, calibration.

## Graphs and communities

Temporal splits. No edges from the future in features. For detection of abuse, test on a later campaign. Report precision at the review capacity a platform has.

## Generated answers

Separate retrieval from generation: oracle passages, your passages, none. Judge support per claim, not only a preference. Sample at least 100 items for human checks with two people and agreement. Use a judge model from a different family from the generator, and report how often the judge contradicts people.

## Agents

| Report | Why |
|---|---|
| Success by an external check | Self-report is optimistic |
| Runs per task, with spread | One trajectory is luck |
| Cost and time per success | Retries hide failure |
| Site snapshot or date | Pages change |
| Harmful actions taken | Purchases, posts, deletions |
| Ablated memory, tools, planner | Which part works |

Run in a sandbox where possible. Live actions on other people's sites need permission and belong in the ethics section.

## Scale

State the largest size actually run, hardware, memory, index build time, and latency at the 50th and 99th percentile under load. Extrapolation is labelled as such.

## Negative results

Findings welcomes them. Show power: the smallest effect you could have detected. Show that the instrument works on a known effect. Then the null means something.

## Output

```text
[WSDM evidence] <claim> -> <design> -> <figure or table>
[Public + private] <dataset> + <dataset>
[Bias handled] position / popularity / bots / time / judge: <how>
[Tuning trials] ours <n>, each baseline <n>
[Human check] n <x>, agreement <x>, judge disagrees <x>
[Worse on] <queries or users>
[Power, if null] detectable effect <x>
```

## Reverify each cycle

- The paragraph on reproducibility and any new policy on model judges.
