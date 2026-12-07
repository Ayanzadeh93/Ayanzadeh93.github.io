---
name: icsme-writing-style
description: Use when drafting or tightening ICSME prose: motivating a maintenance task, stating research questions, answering them visibly, and fitting 10 two-column pages. Does not check format rules.
---

# ICSME writing style

## What the committee reads for

The call names importance of the contribution, originality, presentation quality, soundness, evaluation where it applies, comparison with related work, and replicability where it applies. It also says submissions must show the relevance of results to specific software engineering goals and present a clear motivation. Write so that each of these has an obvious place.

| Named criterion | Where a reader looks |
|---|---|
| Importance | First page: the task and who suffers |
| Originality | Contribution list and the end of related work |
| Soundness | Method and threats |
| Evaluation | Results, one subsection per question |
| Replicability | Data availability paragraph and package |

## Open with a change, not with an industry statistic

A maintenance paper is strongest when page one shows an actual change: a commit that fixed one clone and missed its twin, an upgrade that compiled and failed at run time, a review thread where nobody could say why a flag existed. Five to ten lines of code or a short trace, then what went wrong, then what your work would have said at that moment.

Avoid the opening that quotes how much of software cost is maintenance. Reviewers at this venue have read it many times, and it separates your paper from no other.

## Research questions that can fail

| Weak | Stronger |
|---|---|
| Is our approach effective? | How often does it locate the changed method in the top 5, compared with the retrieval baseline, on bugs reported after the training cut-off? |
| What are the characteristics of refactorings? | Do extract-method refactorings precede a drop in later bug fixes to the same file, after controlling for churn? |
| Do developers find it useful? | Which of the tool's warnings did maintainers act on, and what reason did they give for ignoring the others? |

Each question should be one you could have answered "no".

## Answer boxes

After each results subsection, give a short boxed or bold answer of two sentences with a number and its scope. The scope matters: "in 12 Java libraries from one ecosystem" stops a reviewer writing that you overclaim.

## Page budget for 10 pages

An illustration, adjust to the paper:

| Part | Pages |
|---|---|
| Abstract and introduction | 1.5 |
| Motivating example | 0.5 |
| Approach or study design | 2.5 |
| Results | 3.0 |
| Discussion and implications | 1.0 |
| Threats | 0.5 |
| Related work and conclusion | 1.0 |

The limit counts figures and any appendix. There is no extra room after the references for proofs, prompts or extra tables.

## Output

```text
[Opening] example present / missing
[Questions] <n>, each falsifiable: yes / fix <which>
[Answers] boxed with number and scope: <n of n>
[Budget] intro <p>, method <p>, results <p>, total <p>/10
```

## Reverify each cycle

- Review criteria wording and the page limit.
