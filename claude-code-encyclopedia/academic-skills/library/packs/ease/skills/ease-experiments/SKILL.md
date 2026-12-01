---
name: ease-experiments
description: Use when designing or auditing an EASE study by its method: experiment, survey, interview, case study, mining, benchmark, simulation, review, or LLM-based analysis. Does not replace the standard.
---

# EASE experiments

Use this together with the standard for your method.

Call: https://conf.researchr.org/track/ease-2027/ease-2027-papers

## First question: what would change your mind?

Write the result which would make you abandon the claim. If none, the study tests nothing. For qualitative work: what would be a deviant case, and where did you look for it?

## By method

| Method | Most frequent fatal flaw | Remedy |
|---|---|---|
| Experiment with people | Task effect larger than treatment | Counterbalance, model task and person, pilot times |
| Quasi-experiment | Groups differ before | Baseline, adjust, say it |
| Questionnaire | Who answered is unknown | Frame, response rate, late-responder comparison |
| Interviews | Sample of friends | Sampling logic, variation, stop rule |
| Case study | No case boundary | Unit, context, triangulation, chain of evidence |
| Grounded theory | Coding called theory | Memos, constant comparison, theoretical sampling |
| Mining | Construct is a proxy of a proxy | Manual validation of labels, bots removed, project sampling |
| Benchmark | Contamination, tuned on the test | Time split, held-out, variance |
| Simulation | Calibrated to the result | Sensitivity, validation against data not used |
| Design science, action research | No evaluation apart from the authors | Outside users, rival explanation |
| Systematic review | Search found what was known | Sensitivity with known set, second screener, quality appraisal |
| Replication | Same errors inherited | Own instrument check |
| Meta-science | Judging papers by one rater | Two raters, blind, agreement |

## Size

A reason for n: power for the smallest relevant effect, precision of an interval, information power, saturation with a definition, or "all there were". Print it before the results.

## Multiple everything

Outcomes, subgroups, models, cutoffs, filters. List the analyses that were run. Specification curves cost a day and end the argument. Correct or call exploratory.

## Dependence

Commits within projects, answers within persons, tasks within sessions, models by seeds. Mixed models or aggregation. Ten thousand commits of five projects are five.

## Qualitative

Positionality, role to participants, protocol, language, transcription, coding procedure with versions, disagreement handled, negative cases, checking with participants where it fits.

## LLM as instrument

Model, version, date, prompt, temperature, repetitions. Agreement with people on a random sample, **per category**. Which errors, and their effect on the conclusion. Are participants' texts allowed to leave the institution? LLMs in place of participants: justify in the light of the question, or do not.

## Output

```text
[EASE audit] method <x>, result that would refute <x>
[Fatal flaw checked] <x> -> <remedy done>
[Size reason] <x> · [Analyses run] <n>, reported <n>
[Dependence] levels <x>, handled by <x>
[Deviant case] looked for <where>, found <x>
[LLM] agreement per category <x>, data allowed out <y/n> / none
```

## Reverify each cycle

- The standard's version for the method.
