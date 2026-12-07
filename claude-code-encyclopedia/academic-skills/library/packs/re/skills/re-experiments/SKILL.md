---
name: re-experiments
description: Use when designing or auditing the evaluation of an RE paper: preliminary evaluation for solutions, study design for evaluations, participants, datasets and threats. Does not collect data.
---

# RE experiments

## Match evidence to category

For a solution paper the call expects a preliminary evaluation of effectiveness, ease of use or another quality attribute, and the soundness criterion still asks for rigorous methods, conclusions that follow from the data, stated limitations and threats. Preliminary means smaller, not sloppier.

For an evaluation paper the criteria ask for justified and adequate methods, clear research questions, data collection and analysis, logical conclusions, threats, and a representative setting under impact.

The call recommends the open access paper "The ABC of Software Engineering Research" by Stol and Fitzgerald, as a guide to the limits built into each study type. Use that idea: a lab experiment trades realism for control; a case study trades control for realism. Defend the trade you made and do not apologise for the one inherent in it.

## Choosing a design

| Question | Design | Watch for |
|---|---|---|
| Does technique A help analysts find more defects than B? | Controlled experiment | Learning effects, student proxies, task size |
| How do teams handle changing regulatory requirements? | Case study | Single context, researcher access bias |
| How widespread is a practice? | Survey | Sampling frame, response bias |
| What is known about a topic? | Systematic review | Search recall, quality appraisal |
| Does the classifier work? | Computational evaluation | Dataset size, label ambiguity |

## Participants

Report how many, how recruited, their roles and years of requirements work, and their relation to you. If students stand in for analysts, argue why the task does not depend on experience, or narrow the claim to novices.

## Requirements datasets

Many public RE datasets are small, old or written by students. Check before relying on one:

- Who wrote the requirements and when?
- How many documents, not only how many sentences?
- Who labelled, with what guideline, and with what agreement?
- Do sentences from one document sit on both sides of your split?

Split by project, not by sentence. Sentence-level splits let a model learn a project's vocabulary and look general.

## Errors that matter in RE

For defect or ambiguity detection a missed problem and a false alarm have different costs. Report both, and say what an analyst must do with the output. A tool with high recall on ambiguity that flags every second sentence may be unusable; show the flags per page.

## Language models

Record model, version, dates, prompts and settings, repeat runs, and report spread. Requirements judgements are often subjective, so compare the model's disagreement with the reference to disagreement between two humans on the same items. An illustration: if two analysts agree on 70 percent of labels, a model agreeing with one of them 68 percent of the time is not clearly worse.

## Qualitative rigour

The Q&A page lists what to explain: context, participant selection and its theoretical basis, how data or evidence was collected, the analysis method and why it suits the questions, and how themes arose. It suggests numbered quotations with labelled sources and a codebook with examples. When qualitative data is counted and used quantitatively, report inter-rater reliability or triangulation, or justify rigour without them.

## Threats

Name each threat to the study as run and what you did about it, in one vocabulary throughout.

## Output

```text
[Category] solution / evaluation
[Design] <> because <>
[Who] n=<>, roles <>
[Data] source <>, split by <>
[Human baseline] present / needed
[Threats] <top two with mitigation>
```

## Reverify each cycle

- Category criteria and Q&A guidance on evidence.
