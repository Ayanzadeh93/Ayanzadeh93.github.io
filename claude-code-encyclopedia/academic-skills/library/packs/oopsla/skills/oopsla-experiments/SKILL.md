---
name: oopsla-experiments
description: Use when choosing the evidence for one OOPSLA claim: proofs, performance, expressiveness, bug finding, or a user study. Does not fill the submission form or write the response.
---

# OOPSLA experiments

Use this to match each claim to evidence. The call accepts many kinds, so choosing is your job: https://2027.splashcon.org/track/splashoopsla2027

## Match the claim

| Claim | Evidence that answers it | Common hole |
|---|---|---|
| Sound | A stated theorem with its assumptions, mechanized if you say mechanized | The tool supports features the proof omits |
| Faster | Run time with warm-up, variance, and the same inputs as the baseline | One run, or a baseline at its default flags |
| More precise | The same programs, with false alarms checked by hand on a stated sample | Counting alarms as bugs |
| More expressive | Programs that others reject, taken from code you did not write | Examples invented to fit the rule |
| Finds bugs | Reports with their status: confirmed, fixed, rejected, unanswered | Only the confirmed ones are listed |
| Easier for people | A study with tasks, participants, and an ethics statement | The authors judged it themselves |
| Scales | Size against time on real programs, with the timeouts shown | Timeouts dropped from the plot |

## Performance on managed runtimes

Report start-up and steady state separately when a JIT is involved. Use several fresh processes, not only several iterations in one. Pin versions and flags of the runtime. Say which machine, and whether frequency scaling was off. Give an interval, not only a mean. Report memory if you trade it for time.

## Evaluating with a language model

State the exact model and version, the date, the prompts, the sampling settings, and the number of runs. Check whether the benchmark could be in the training data. Compare with a method that has no model. The evidence still has to show something about languages. Otherwise see the scope test in `oopsla-topic-selection`.

## People as participants

Submitting means you accept ACM's policy on research with human participants. Describe the approval or the reason none was needed, without naming the institution in the review copy.

## Failures

| Finding | Result | Fix |
|---|---|---|
| A number with no log | A result that does not exist is grounds for desk rejection | Run it or cut it |
| The main table is in the appendix | Reviewers need not read it | Move it into the 23 pages |
| A baseline nobody can rebuild | The comparison is not evidence | Pin the version and include it in the artifact |
| A claim the artifact cannot show | No Results Reproduced badge | Narrow the claim, or explain the deviation now |

The artifact call asks for the compared system too when you ran it to make new numbers. Keep it from the first day.

## Output

```text
[OOPSLA evidence] claim -> evidence -> where in the paper
[Holes] <claim with none>
[Baselines] <name, version, flags>
[Runs] <processes, iterations, interval>
[Needed for the artifact] <systems, inputs, hardware>
```

## Reverify each cycle

- The evidence sentence in the FAQ.
- ACM's human participants policy.
- The badge criteria: https://2027.splashcon.org/track/splash-2027-artifact-evaluation
