---
name: saner-experiments
description: Use when evaluating an analysis, reengineering or evolution technique for SANER: ground truth, subject systems, precision and recall, agent runs, user tasks. Does not execute the study.
---

# SANER experiments

## What soundness means here

The research criteria ask that contributions be supported by rigorous use of appropriate research methods. For analysis tools the weak point is usually ground truth.

## Building an oracle

| Task | Oracle options | Bias to name |
|---|---|---|
| Architecture recovery | Developer-drawn views, directory structure, documented modules | Documents drift; folders are not architecture |
| Clone detection | Injected clones, manual judgement of reported pairs | Injection favours certain edit types; precision only |
| Call graph or dependency extraction | Runtime traces, hand-checked sample | Traces cover only executed paths |
| Migration or transformation | Existing human migration commits, test suite | Humans change more than needed; tests are thin |
| Fault or smell prediction | Issue-linked fixes | Linking errors |

Say who made the oracle, whether they saw your output, and how disagreements were settled.

## Precision without recall

When full recall is unknowable, report precision on a random sample with its size and interval, and estimate recall on a seeded or exhaustively labelled slice. Do not quote counts of findings as success: five thousand reports with unknown precision is a cost to the user.

```text
Illustration: 200 sampled reports, 164 correct
precision 0.82, 95% interval about 0.76 to 0.87
```

## Subjects

Mix sizes, domains and ages. Include at least one system that is awkward for you: mixed languages, generated code, a build that fails. Report what the tool did there. Report how much of each system could be parsed, as a share of files or lines.

## Cost

Time and memory against system size, on stated hardware. For model-based steps add tokens or money per system, and variance across runs.

## Agentic techniques

The agentic track names evaluation quality: tasks, baselines, metrics, datasets, studies. Apply the same discipline in the research track. Fix a budget per task, give the baseline the same budget, log every trajectory, count a run that edits tests to pass as a failure, and sample successes for manual inspection. Separate what the model does from what the scaffolding does by removing one at a time.

## Comprehension and developer studies

Choose tasks that need the recovered information, compare against the normal IDE and search, measure correctness before time, and report participants' experience.

## Statistics

Pair measurements by system, show each system's value in a dot plot, and give effect sizes. Twelve systems do not support fine-grained subgroup claims.

## Threats

Write them against your oracle and subjects, with the mitigation actually performed.

## Output

```text
[Oracle] <source>, built by <>, blind to output: yes / no
[Precision / recall] <> on <n>
[Coverage] <% parsed>
[Cost] <time, memory, money>
[Awkward subject] <name and result>
```

## Reverify each cycle

- Evaluation criteria for the track used.
