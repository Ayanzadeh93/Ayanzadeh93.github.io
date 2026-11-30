---
name: oopsla-reproducibility
description: Use when recording the proof, configuration, or command behind each OOPSLA result, so the Data-Availability Statement and the Results Reproduced badge can be met. Does not invent a number.
---

# OOPSLA reproducibility

Use this while the experiments run. It feeds `oopsla-artifact`.

Badge criteria: https://2027.splashcon.org/track/splash-2027-artifact-evaluation

## The claims ledger

One row per claim in the abstract, introduction, and evaluation. The artifact call asks for a list of all significant claims and how each is reproduced, so this table becomes part of your README.

```text
claim | section | kind (proof, time, count, study) | command | inputs | machine | expected output | status
```

Status is run, rerun, or planned. A planned row may not appear as a result in the paper. The call names claimed results that do not exist as grounds for desk rejection.

## By kind

- **Mechanized proof.** Prover and library versions, the file and line of each theorem in the paper, and the output of the axiom check. Map names: paper lemma to mechanized lemma. List every admitted step.
- **Performance.** Commit, compiler, runtime and flags, processor, memory, operating system, number of processes. Say how someone on another machine will know the trend reproduced, because the exact numbers will not match.
- **Counts of bugs or alarms.** The raw list with a label for each, who labelled it, and on what date.
- **User study.** The protocol, the tasks, and the analysis script. Not the raw personal data.
- **Language model runs.** Model version, date, prompts, settings, and saved outputs. A hosted model can change or vanish, so saved outputs are what a reviewer can check.

## Deviations that are accepted

The artifact call lists reasons you may fall short of the ideal, each with a duty: licensed or private benchmarks (include the public ones, or supply alternative data), hardware-dependent numbers (explain how to recognize the trend), very long runs (provide small representative inputs), and special hardware (say how to get access, and write to the chairs early).

## Failures

| Finding | Result | Fix |
|---|---|---|
| A script that prints a figure from a spreadsheet | The step before it cannot be repeated | Script from raw output |
| An unpinned dependency | The build breaks by evaluation time | Lock versions, save the image |
| A lemma admitted in the mechanization | "Mechanized" is false | Prove it, or say which part is not |
| All inputs are private | Not enough to show the tool works | Add public inputs for each major claim |

## Output

```text
[OOPSLA ledger] <claims> total · run <n> · planned <n>
[Not reproducible elsewhere] <claim: accepted reason>
[Admitted or assumed] <list>
[Pinned] <toolchain versions>
```

## Reverify each cycle

- The badge definitions and the list of justified deviations.
- The proof-artifact guidelines the call links.
