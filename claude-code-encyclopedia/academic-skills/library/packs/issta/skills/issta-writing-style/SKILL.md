---
name: issta-writing-style
description: Use when writing ISSTA prose around one fault: motivating bug, why tools miss it, idea, what counts as found, and limits. By type, with AI use in methods. Does not trim.
---

# ISSTA writing style

Use this when results exist.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers

## A fault on page 2

Pick a real one from your results. Show at most fifteen lines. Answer in order: what a user sees, where it comes from, why existing tools do not find it (the precise step where each stops), what would have to be known to find it. The last answer is your idea. Return to this fault in the approach and in the evaluation.

Do not choose the fault for which your tool is best and the others happen to be blind for a trivial reason. A reviewer will run them.

## Count words

| Word | Define |
|---|---|
| Found | Reported by the tool, triaged, unique by which rule |
| New | Not in the tracker on which date |
| Confirmed | By a maintainer, link withheld in review |
| Fixed | Merged |
| Unique | Stack hash, root cause, or patch. Give two counts |
| True positive | Decided by whom, with what agreement |
| Correct patch | Passing tests is *plausible*. Correct needs judgement or proof |
| Covered | Line, edge, path; by which instrument |

A table "reported, triaged, unique, confirmed, fixed, rejected, pending" replaces three paragraphs. Print rejected.

## Structure of an approach section

Overview on the fault. Then each step as: input, output, guarantee or heuristic, what is lost. Algorithms only where order matters. If a model is used: prompt shape, context, what is parsed, what happens when it answers nonsense.

## Claims

"Outperforms" needs metric, budget, subjects, repetitions, test. "Scales" needs the largest that worked and the first that did not. "Precise" needs a denominator. "Practical" needs somebody who used it. "General" needs a second language, domain, or tool.

## Threats

Write them as decisions: what could be wrong, what you did, what remains, direction of bias. Delete the paragraph about external validity that fits every paper.

## Experience papers

Judged by perspective. Each lesson: situation, evidence, boundary, advice to a named role. Seven lessons are too many. Keep those that contradict what one would expect.

## Replicability

A ledger: claim, original evidence, our setting, result, verdict, possible cause. Friendly and exact. Report communication with the authors.

## AI use

Follows ACM: any use in **conducting** the research (design, data, code, tests, analysis, charts) is described in detail in the methods. Use for writing needs no disclosure. Prohibited: invented results, citations, or data, unattributed generated content, hidden instructions to reviewers or systems. Put the description where a reader repeating the study would look.

## Output

```text
[ISSTA prose] fault <x>, appears in sections <list>
[Each tool stops at] <step, verified by running>
[Count table] reported / triaged / unique / confirmed / fixed / rejected / pending
[Claims repaired] <n> · [Threats as decisions] <n>
[Lessons / ledger] <n> / not this type
[AI in methods] <steps> / none
```

## Reverify each cycle

- AI policy wording.
