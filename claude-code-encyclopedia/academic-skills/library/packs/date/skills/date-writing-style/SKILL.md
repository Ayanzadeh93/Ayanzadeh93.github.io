---
name: date-writing-style
description: Use when writing six DATE pages: flow step first, result with stage and corner, and IEEE AI disclosure. Suits D, A, T, and E tracks. Does not check geometry.
---

# DATE writing style

Use this for prose in little space.

Call: https://www.date-conference.com/call-for-papers

## Six pages have one job each

1. Step, pain, idea, results (with numbers), contributions in four lines.
2. Background that **this** method needs, and the closest work.
3. and 4. Method, around one worked example of ten gates, three tasks, or one layer.
5. Experiments.
6. Experiments, limits, conclusion in five lines.

If page 1 has no number and no figure, rewrite page 1.

## Numbers with their stage

| Quantity | State |
|---|---|
| Area, delay, power | Node, library, corner, stage (synthesis, route, sign-off), activity |
| Run time | Machine, threads, timeouts included or not |
| Quality | Against which tool and version, at equal effort |
| Coverage, yield | Fault model, sample, confidence |
| Accuracy of a model | Against measurement or against a simulator |
| Deadline met | Method of analysis, platform, interference |
| Energy | Measured or estimated, what is included |
| Improvement | Geometric mean, with worst case |

Percent improvements of percent are confusing: give both values.

## Method in EDA style

Problem statement in four lines: given, find, subject to, minimizing. Complexity. Algorithm with names that mean something. One figure showing an example before and after. What happens if it does not converge. For learning-based methods: features, labels and their cost, split by design and not by sample, training time included in the comparison.

## By track

**D**: quality and time together. **A**: the whole system works, and against what. **T**: what escapes. **E**: guarantees, and what they assume.

## Blind

No names, no acknowledgements of projects. Your earlier work is cited in full and discussed in such a way that it does not disclose that you wrote it. Project names of funded consortia in the text ("within the XYZ project") reveal. Multi-partner project papers are the exception: they need not be blind.

## AI-generated text

DATE follows IEEE's guidelines, linked from the call: https://conferences.ieeeauthorcenter.ieee.org/author-ethics/guidelines-and-policies/submission-policies/ Read on 29 November 2026, they ask that AI-generated text, figures, images, or code be disclosed in the acknowledgements: the system by name, the sections that contain it, and briefly to what extent. Editing and grammar help is outside this, and disclosure of it is recommended. In review the acknowledgements cannot name projects, so keep only this disclosure there.

## Output

```text
[DATE prose] page <n>
[Given / find / subject to / minimizing] four lines
[Worked example] <x>
[Numbers] stage and corner <n of n>, worst case given
[Learning] split by design, label and training cost counted / not learning
[Blind] no projects named · [AI] per IEEE, wording read <date>
```

## Reverify each cycle

- The IEEE AI text and the blind rule.
