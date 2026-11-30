---
name: recsys-reproducibility
description: Use when keeping a RecSys experiment repeatable: dataset versions, filters, splits, tuning logs, and study materials. Reviewers are asked about replicability. Does not cover the track submission.
---

# RecSys reproducibility

Use this as the project starts. Reviewers are asked to consider the replicability of reported research, in every track.

Call: https://recsys.acm.org/recsys26/call/

## From raw file to matrix

Most irreproducible recommendation results are lost here. Keep a log with counts after every step:

```text
step                              users    items    events
raw download, sha256 <...>        <n>      <n>      <n>
drop duplicates (user,item,time)  <n>      <n>      <n>
event types kept: <...>           <n>      <n>      <n>
rating threshold >= <x>           <n>      <n>      <n>
time window <from> to <to>        <n>      <n>      <n>
k-core <k>, iterative: yes/no     <n>      <n>      <n>
train / valid / test              <n>      <n>      <n>
users in test but not in train    <n>
```

Print this table in the paper or the repository. Two papers on "MovieLens-1M" with different totals are on different datasets.

Publish ids of each split. Time zones, and ties in timestamps, change them silently.

## Tuning log

One line per trial, for all methods: parameters, seed, validation metric, duration, machine, exit status. Failed trials count in the budget. Do not prune the log to the winners. From it make a plot of best validation result against number of trials: it shows whether a method was still improving when you stopped.

## Metric code

Use one implementation and test it on a toy list with the answer worked by hand. Save the recommended lists (top 100 per user, method, seed), so that other metrics can be computed later without training.

## Language models

Model identifier, date, decoding settings, all prompts and replies, and the mapping from generated text to catalogue items, including how failures to map were counted.

## Studies

Protocol, screens as images, randomization code, recruitment text, exclusion rules with dates, raw answers with codes, analysis script run on simulated answers before real ones came in. Consent for sharing decides what may be public.

## Online experiments

Experiment id, start and end, assignment unit, metric definitions in words and code, changes during the run, and who decided to stop. Keep the decision record. It answers "was it stopped when it looked good?"

## Proof

Once, before submission, a person who did not write the code goes from raw file to one number. Record what they had to ask. Every question is a missing line.

## Output

```text
[RecSys record] pipeline table complete: yes/no · splits published as ids: yes/no
[Trials] logged <n>, failed kept <n>, curve drawn
[Lists saved] top <k>, methods <n>, seeds <n>
[Metric test] hand example passes
[Study materials] protocol, exclusions, script: <ok>
[Outside rerun] <number> matched within <x>, questions <n>
```

## Reverify each cycle

- Whether a reproducibility checklist is required at submission.
