---
name: cikm-experiments
description: Use when designing CIKM evidence that spans retrieval quality, system cost, and knowledge correctness. Covers RAG, agents, model judges, and crowd labels. Does not log them.
---

# CIKM experiments

Use this to satisfy three kinds of reviewer with one set of experiments.

Call: https://cikm2026.diag.uniroma1.it/full-research-papers/

## The three-way check

For every main claim give at least one number of each kind that applies:

| Quality | Cost | Truth |
|---|---|---|
| nDCG, recall, task success | Latency at percentiles, index size, build, money | Share of facts verified by people |
| By query type | Under updates | Agreement between people |
| Significance | At three sizes | What kind of errors |

Most rejected papers have one column full and another empty.

## Retrieval-augmented generation

Report retrieval alone, generation with gold passages, generation with yours, generation with none. Then you know which part moved. Change the chunking and the number of passages. Add stale, contradictory, and irrelevant passages deliberately. Measure support for each claim and not only the answer.

## Data systems

Realistic skew and updates. Cold and warm. Concurrency. Correctness beside speed: for approximate answers, error with confidence. Compare to a tuned production engine. Show when the old way wins.

## Knowledge

Sample stratified by type and by confidence, label by two people, estimate with an interval. Show precision by type. Examine what is missing, because recall is hard: capture and recapture, or a closed domain. Test time: are facts still true?

## Agents

External success check, repeated runs, cost per success, tool errors injected, permissions. Compare with a simple pipeline of the same budget. It is often close.

## Models as judges

| Must have | Reason |
|---|---|
| Agreement with people on at least 100 items | Otherwise unknown |
| Different family from the system judged | Self-preference |
| Order and length controls | Known biases |
| Prompt, version, date | Repeatable |
| Conclusion unchanged under a second judge | Robust |

## Crowd

Pay, qualification, instructions, checks, agreement, and what was dropped. In the era of language models also: how you know that people did the work.

## Ablation and leakage

Remove each part. Check if the benchmark is in the training data of any model used: prompt for completions, use items written after the cutoff, or build new ones.

## Where it fails

Type of query, table, or entity with the worst result, with an example. State whether it can be detected at run time.

## Output

```text
[CIKM evidence] <claim> -> quality <x>, cost <x>, truth <x>
[RAG parts] retrieval / gold / ours / none: shown
[Updates, skew, concurrency] <tested>
[People] items <n>, raters <n>, agreement <x>
[Judge] family <x>, agreement <x>, second judge same conclusion
[Leakage] tested by <x>
[Worst type] <x>, detectable: yes/no
```

## Reverify each cycle

- The evaluation topics in the call and the AI policy.
