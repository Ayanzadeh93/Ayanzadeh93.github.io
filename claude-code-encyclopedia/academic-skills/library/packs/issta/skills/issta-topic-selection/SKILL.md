---
name: issta-topic-selection
description: Use when deciding whether testing or analysis work is an ISSTA research paper, experience paper, or replicability study, and choosing one of its areas. Looks at the oracle and the subject. Does not draft.
---

# ISSTA topic selection

Use this before the abstract deadline of 8 January 2027.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers

## Two questions about any testing or analysis idea

**What is the oracle?** How does anybody know that the program was wrong, the report true, the patch correct? Implicit (crash), differential, metamorphic, specification, human, upstream confirmation. If a language model is the oracle, what checks the model?

**What is the subject?** On which programs would a practitioner run this tomorrow? Benchmarks stand for programs and are not the target.

An idea with a new generator and an old oracle is incremental unless the generator reaches something. An idea with a new oracle is rarely incremental.

## Type

| | Research | Experience | Replicability |
|---|---|---|---|
| Called | Innovation | Evaluation | Replication |
| Judged on | Importance, originality, soundness | Importance and scope, insights and evidence, perspective | Comprehensiveness, validity, perspective, artifact availability |
| Needs | Something that was not possible | Lessons for others | **New, significantly broadened inputs**, more than rerunning |
| Title ends with | | (Experience Paper) | (Replicability Study) |

All are judged on verifiability and transparency, and on presentation.

A replicability study follows "different team, different experimental setup". It is encouraged to target techniques which were evaluated on proprietary programs, and to compare several approaches. Reimplementation and rerunning of the authors' artifact are both insufficient by themselves. It reports what replicated and what did not.

## Area

One primary, one optional secondary. The call names AI for analysis and testing, analysis and testing for AI, test generation, debugging and repair, verification and analysis techniques, security, domain-specific, empirical and user studies. It says eight in all. The area chooses an area chair, and thereby the reviewers. A fuzzer for compilers is test generation if the generator is new, and domain-specific if knowledge of compilers is.

## AI papers: three tests

1. Contamination: were the benchmark's programs, bugs, or fixes in the training data?
2. Attribution: does the pipeline without the model get most of it?
3. Durability: will the finding hold for the next model?

If all answers are unfavourable, write another paper.

## Neighbours

ICSE, FSE, ASE for software engineering at large. ICST for testing with more room for practice. OOPSLA, PLDI, SAS for analysis as theory or language. USENIX Security, CCS for vulnerabilities. ISSRE for reliability. MSR for mining. TACAS and CAV for verification tools. What marks ISSTA: evidence about tools that find, explain, or prevent faults.

## Output

```text
[ISSTA fit] research / experience / replicability / elsewhere <venue>
[Oracle] <x>, checked by <x> · [Subject] <programs, who runs it>
[Not possible before] <x> / [Lesson] <x> / [Broadened inputs] <x>
[Area] <primary>, <secondary>
[AI tests] contamination <x>, attribution <x>, durability <x> / no model
[Per author] <n>/7
```

## Reverify each cycle

- Types, title marks, areas, the cap per author.
