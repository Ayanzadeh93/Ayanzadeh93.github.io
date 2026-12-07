---
name: icpc-topic-selection
description: Use when deciding if a study or tool is a program comprehension contribution and which ICPC track should carry it, or whether ICSME, SANER, MSR, ICSE or an education venue is a better home. Does not draft.
---

# ICPC topic selection

ICPC is about how people, and the tools that help them, come to understand software. The 2027 edition is the 35th, held as an IEEE/ACM conference in Dublin on 25 and 26 April 2027.

Call: https://conf.researchr.org/track/icpc-2027/icpc-2027-research-track

## The understanding test

Finish this sentence before anything else: "After reading, we know something new about how someone makes sense of software, or we have a measured way to help them do it." A faster static analysis that no reader ever consults does not finish it. A summarizer whose output developers can act on does. The research call says that submissions clearly outside the scope of program comprehension are grounds for desk rejection, so scope is a gate here, not a soft preference.

## What the call lists, in groups

| Group | Examples named in the call |
|---|---|
| AI-assisted programming | Understanding generated code, mixed human and AI codebases, effects of assistants on comprehension and cognitive load |
| Humans | Collaboration, gender, information processing strategies, emotions, education of programmers |
| Theory and method | Cognitive theories tested through experiments, surveys and case studies |
| Support | Visualization, summarization, search and browsing, automated tooling |
| Artifacts | Anything developers read: requirements, tests, crash logs, API documents, models, forum answers, review messages, videos |
| Context | Maintenance, migration, security, auditing, testing, legacy, mobile, spreadsheets, product lines |
| Edges | Legal questions such as licensing and reverse engineering, transfer to industry |

## Track by evidence

| What you hold today | Track | Main text |
|---|---|---|
| A finished study or technique with evidence | Research | 10 pages |
| A new direction with only early evidence | ERA | 4 pages |
| A replication, or a well powered null result | RENE long | 10 pages |
| Dead ends from work you already published | RENE short | 4 pages |
| A working tool you can show live | Tool Demonstration | 4 pages |
| A recent journal paper in a listed journal | Journal First | talk proposal, 2 pages |

## Neighbouring venues

| Weight of the work | Look at |
|---|---|
| Maintenance and evolution in general | ICSME |
| Analysis, reengineering, reverse engineering technique | SANER or SCAM |
| What repository data shows at scale | MSR |
| Cognition measured on students learning to program | ICER or SIGCSE |
| Interaction design of a developer interface | CHI or VL/HCC |
| Broad software engineering significance | ICSE, FSE, ASE |

## Worked cases

**A model that writes method summaries.** A leaderboard of BLEU or similar scores is a weak ICPC paper. Add a study of whether readers answer questions about the method better or faster with the summary, or at least an error analysis tied to what readers need.

**An eye tracking study of reading order in two languages.** Squarely inside. The risk is power and task validity, not scope.

**A migration tool for build files.** Inside only if the paper explains what developers failed to understand and shows the tool changes that.

**Mining commit messages for sentiment.** Needs a line from sentiment to understanding or collaboration. Without it, MSR is the better fit.

## Output

```text
[ICPC fit] in / needs a comprehension link / elsewhere
[Reader, artifact, task] <who, what, doing what>
[Track] research / ERA / RENE long / RENE short / tool / journal-first
[Open on 2026-12-07] yes / no (<next window>)
[Alternative] <venue and reason>
```

## Reverify each cycle

- Topic list, track list, which tracks run, and whether ICPC is still beside ICSE.
