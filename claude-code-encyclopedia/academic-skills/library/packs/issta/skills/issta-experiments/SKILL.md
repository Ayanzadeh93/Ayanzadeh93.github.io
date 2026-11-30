---
name: issta-experiments
description: Use when designing ISSTA evaluation of fuzzers, analyzers, repair, or LLM-based tools: budgets, repetitions, triage, contamination, statistics, and developers. Does not report.
---

# ISSTA experiments

Use this before spending the machine time.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers

## Questions before metrics

Three research questions at most, each with the decision it informs: *Should someone use this? Why does it work? Where does it fail?* A fourth about parameters may go into a paragraph.

## Subjects

Rule, date, commits. Reasons for exclusion. Is there overlap between subjects used while building and those used for evaluation? Keep a held-out part that nobody runs until the end, and say when it was opened.

For learned or LLM tools: bugs disclosed after the training cutoff, or private ones, or systematic renaming and mutation. Report both, and the drop.

## Randomized tools

At least ten repetitions and better twenty, 24 hours as the custom for fuzzers with a reason if less, same cores and memory, pinned. Plot over time with intervals. Mann-Whitney U and effect size Â12 per subject, not only in total. State the seeds and corpora. Coverage measured by one independent instrument for all tools.

Budgets include the model's money: tokens, calls, dollars, time. Compare at **equal cost** once.

## Static tools

Precision from a random sample of warnings, labelled by two people who did not write the tool, blind to which tool it came from, with agreement. Recall needs known faults: say where from, and what they leave out. Time and memory per thousand lines, timeouts as counts.

## Repair and generation

Plausible and correct reported apart. Correct decided by two with a written criterion, and patches published. Tests that the tool saw are not the tests that judge. Generated assertions which record present behaviour find no fault: mutate the program and see if they fail.

## Triage

Every counted report is looked at by a person. Deduplicate by root cause. Keep a log: id, verdict, reason, labeller, minutes. Minutes per true report is the number that practitioners ask for.

## Mutation

Mutants differ from faults. If used, name operators, sample, equivalent mutants handling, and check correlation on a few real faults.

## Model as judge

Agreement with humans on a random sample and by class. Stability over reruns. Never the same model as generator and judge without a control.

## Developers

Approval, recruitment, task, control, what they thought before. Eight people can show how it is misused. They cannot show that it is faster.

## Negative

A table of subjects on which it loses, with cause found by looking.

## Output

```text
[ISSTA evidence] questions <3>, decisions <3>
[Subjects] rule, held-out opened <date>, contamination drop <x>
[Repetitions] <n>, budget <x>, equal cost <x>
[Precision] sample <n>, labellers <2, blind>, agreement <x>
[Plausible / correct] <n / n>
[Triage] reports <n>, minutes per true <x>
[Loses on] <subjects, causes>
```

## Reverify each cycle

- Criteria per type.
