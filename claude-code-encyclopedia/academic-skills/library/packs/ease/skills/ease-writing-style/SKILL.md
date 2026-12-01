---
name: ease-writing-style
description: Use when writing EASE papers that state design, deviation, and limits plainly, separate observation from interpretation, and fit the attributes of the matching empirical standard. Does not analyze.
---

# EASE writing style

Use this with the standard open beside the text.

Call: https://conf.researchr.org/track/ease-2027/ease-2027-papers

## Write for a checklist

Reviewers are encouraged to do a standards-based review with the Empirical Standards tool. They tick attributes. Make each findable: same word as the standard, in a sentence that begins a paragraph. "We justify the selection of cases as follows." Plain beats elegant.

## Structured abstract, unstructured text

Background, aim, method, results, conclusion: five sentences, each true if read alone. The result sentence contains n, effect, and uncertainty. No "promising".

## Method section order

1. Question and why this method can answer it.
2. Design, with a figure if more than three steps.
3. Sampling: population, frame, procedure, size with reason, response.
4. Instrument and its origin, pilot changes.
5. Collection: when, who, circumstances.
6. Analysis: planned, deviations, exploratory. Three lists.
7. Quality criteria that belong to this tradition.
8. Ethics.

## Deviations

A table: planned, done, reason, effect on inference. Empty tables are suspicious, long ones are honest.

## Results and interpretation

Results: what was observed, no verbs of cause. Discussion: what it may mean, two readings at least, the one you do not prefer included. Implications for a named person: "a team lead who must decide about X next week".

| Tradition | Wrong word | Right word |
|---|---|---|
| Questionnaire | developers think | respondents reported |
| Mining | developers do | commits show |
| Interview | 60% of developers | six of ten interviewees, theme present |
| Experiment | proves | supports, at this effect and interval |
| Grounded theory | we found categories | we constructed, from |
| Review | the literature shows | the 43 included studies report |
| LLM as subject | the model understands | outputs matched on |

## Nonsignificant

"No difference was found" needs interval or equivalence bound. "The data are compatible with effects between -3 and +5 minutes; we consider 4 relevant" is a result.

## Threats

In the vocabulary of the method: construct, internal, conclusion, external for experiments. Credibility, transferability, dependability for qualitative work. Publication and selection bias for reviews. Two sentences each: what, and what we did. Delete generic ones.

## AI content

ACM's policy on authorship applies. Tools in the research (coding of data, labelling, analysis) are described in the method with validation against people.

## Output

```text
[EASE prose] standard <x>: attributes as opening sentences <n of n>
[Abstract] result sentence with n, effect, uncertainty
[Planned / deviated / exploratory] <n / n / n>
[Interpretation] second reading <x>
[Verbs corrected] <n> · [Null] interval or bound <x>
[AI in method] <step, validated against people> / none
```

## Reverify each cycle

- The standards tool and the AI policy.
