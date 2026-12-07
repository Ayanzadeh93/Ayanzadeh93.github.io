---
name: icpc-experiments
description: Use when designing or auditing the evidence for an ICPC paper: human studies of comprehension, tool evaluations, LLM-assisted comprehension and mining analyses. Does not collect data or approve ethics.
---

# ICPC experiments

## Ethics before recruiting

The research and ERA calls require compliance with the ACM policy on research involving human participants and subjects, and ask authors to declare it at submission; RENE says the same. Get the approval, or the written exemption, before the first participant. Mined data about identifiable developers deserves the same thought.

## Pick the design

| Question | Design | Main trap |
|---|---|---|
| Does form A read better than B? | Within-subjects with counterbalancing | Learning from one task to the other |
| Does a tool help on realistic tasks? | Between-subjects or crossover | Training time differs |
| How do experts approach unfamiliar code? | Think-aloud, observation | Talking changes behaviour |
| What do practitioners struggle with? | Interviews, then survey | Leading questions |
| Where does attention go? | Eye tracking | Tiny snippets, calibration drift |
| Do readability metrics predict anything? | Correlate metric with human outcomes | Size confounds everything |

## Tasks decide validity

Use more than one kind: predict output, locate the line responsible, modify behaviour, explain intent. A study with only output prediction on ten line puzzles measures mental arithmetic. Pilot until each task has neither floor nor ceiling.

## Participants

State recruitment, screening, experience measure, compensation and exclusions. Students are fine when the question is about novices or when you argue why the effect should not depend on experience. For online recruitment, describe attention checks and how you handled suspected assistant use by participants, which now threatens unsupervised comprehension tasks directly.

## Analysis plan

Decide before looking:

- the primary outcome, one of them;
- the model, for repeated measures usually mixed effects with random participant and snippet;
- how timeouts and wrong answers enter time analyses;
- correction for multiple comparisons;
- the smallest effect worth caring about.

## Power sketch

```python
from statistics import NormalDist
def n_per_group(d, alpha=0.05, power=0.8):
    z = NormalDist().inv_cdf
    return round(2 * ((z(1 - alpha/2) + z(power)) / d) ** 2)
for d in (0.3, 0.5, 0.8):
    print(d, n_per_group(d))
```

This normal approximation is rough and ignores repeated measures, but it shows that a medium effect between two groups needs around sixty per group. With 18 people total, call the work a pilot or move it to ERA.

## Evaluating generated explanations

- Compare against the best simple baseline: the existing comment, or the signature and names alone.
- Record model name, version or date, prompt, temperature and number of samples.
- Check for leakage: public methods and their comments may be in training data, so include code written after the cutoff or private code.
- Have two raters label factual errors and report agreement.
- A model acting as judge needs validation against human labels on a sample before its scores mean anything.

## Threats that matter here

Construct: proxy for understanding. Internal: order, fatigue, familiarity. External: snippet length, language, population. Conclusion: power and many tests. Write what you did against each one rather than listing them.

## Output

```text
[Question -> design] <pairs>
[Primary outcome] <one> · [Model] <formula>
[n] planned <n>, power basis <effect>
[Ethics] approval / exemption / MISSING
[Weakest link] <one> and the added control
```

## Reverify each cycle

- Human participant policy wording and any new study registration option.
