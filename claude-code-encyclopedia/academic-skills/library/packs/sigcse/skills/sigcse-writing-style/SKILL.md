---
name: sigcse-writing-style
description: Use when writing SIGCSE prose for teachers and researchers: context first, claims sized to evidence, reflection that can be acted on, accessible figures. By track. Does not analyze data.
---

# SIGCSE writing style

Use this with the criteria table of your track beside you.

Call: https://2027.sigcse-ts.acm.org/track/sigcse-ts-2027-Papers-1

## A reader teaching somewhere else

They have 300 students or 12, a quarter or a semester, Java or Python, graduate assistants or none. Each sentence about what happened needs enough context for them to ask: would it happen here? Give in the first page: institution kind, course and position in the curriculum, number of students, prior knowledge, language, weeks, staff per student, assessment, modality. Anonymized as "a large public university in ...", with no names.

## Headings from the criteria

Motivation, prior and related work, approach, evidence, contribution and impact, presentation, reference integrity. The review form has a box for each. Reviewers fill boxes: let them find the text. This does not mean using these words as titles. It means that the sentence answering each box is the first in its section.

## Track voices

**CER.** Questions numbered. Results in the same order under the same numbers. Interpretation separated from result. Threats concrete: "the same instructor taught and graded both sections, so ...". Avoid the list of generic threats.

**ERT.** First person plural and past tense. Situation, what we tried, what we saw, what we think caused it, what we changed, what we would tell you. Failure gets space. Write down what it costs: hours per week, grading, accounts, licences, training.

**PCI.** A claim in the title or first paragraph. Objections in their strongest form, answered. Evidence named as what it is: review, secondary data, program numbers. For curricula: context before, what it took, impact, suggestions.

## Numbers and quotes

| Avoid | Write |
|---|---|
| "students loved it" | 61 of 84 respondents (of 143 enrolled) agreed or strongly agreed |
| "significantly improved" | median rose from 62 to 68, 95% CI of difference 1 to 11, no comparison group |
| "many students said" | 14 of 22 interviewees, e.g. P7: "..." |
| "engagement increased" | submissions per student per week from 2.1 to 3.4 |
| "diverse students" | how asked, how many, and what they said |

Response rate with each survey. Quotes with participant codes that cannot be linked across papers. Report demographics only as collected, with consent, and no cells so small that a person can be recognized.

## Language about people

Describe groups as they describe themselves. "Novices" and not "weak students". Deficit phrasing is noticed by reviewers.

## Abstract

Up to 250 words, plain text, no subheadings, no citations, the same in EasyChair and PDF. Bidding happens on it: context, what was done, what was found with a number, for whom it is useful. Chairs may desk reject an abstract that does not help bidding.

## AI

ACM's policy as quoted on the symposium's page: use in **conducting** research (design, data, coding, analysis, charts) is described in detail in the methods section. Use for **writing** does not have to be disclosed any more. The reviewer FAQ on the papers page still says that acknowledgement is required. Acknowledge, in the space reserved: it costs a line and ends the discussion. If copyrighted works, for example exercises from a course site, were input to a model, explicit permission from the holders is needed and has to be disclosed in the acknowledgements.

## Output

```text
[SIGCSE prose] track <x> · context complete <items>
[Criteria] first sentence found for <n of 7>
[Numbers with denominators] <n of n>, response rates <n>
[Costs to adopt] <listed / not ERT>
[Objections] <n> / not PCI
[Abstract] <n>/250, same in both
[AI] research use in methods / writing acknowledged / permission <x>
```

## Reverify each cycle

- The AI page, which has changed, and the FAQ.
