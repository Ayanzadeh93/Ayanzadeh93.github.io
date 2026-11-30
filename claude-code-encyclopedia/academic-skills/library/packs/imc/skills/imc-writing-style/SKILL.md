---
name: imc-writing-style
description: Use when writing IMC prose: limits of the vantage before claims, numbers with denominators and dates, inference separated from observation, and careful language about networks and people. Does not analyze.
---

# IMC writing style

Use this once the analysis is frozen.

Call: https://conferences.sigcomm.org/imc/2027/cfp/

## Three verbs

Keep them apart in every paragraph.

| Verb | Meaning | Example |
|---|---|---|
| We observed | It is in the packets | 4.1% of 2.3 M resolvers answered on port 853 on 12 March |
| We infer | A rule turned observations into a property | We label a resolver open if it answered from three networks |
| We conclude | A statement about the world | Operators turned encryption on and did not restrict it |

A sentence that uses the third verb for the first kind of evidence is the standard criticism. Mark inference rules with a name and number (R1, R2), state their error, and refer to them.

## A number is four things

Value, denominator, date, vantage. "12% of domains (of 1.0 M in the list of 3 March 2027, from six cloud regions)". Where four things in a row become unreadable, put them in a table and write prose about differences.

Words that need care: "the Internet" (which part did you see), "users" (addresses are not users), "clients" (behind address translation), "most" (of what weight: domains, traffic, people), "adoption" (configured, offered, negotiated, or used), "caused" (what varied and what did not), "censored" (by whom, as opposed to broken).

## Limits early

After the description of data comes a paragraph "What we cannot see", before results: protocols, networks, hours, people, behaviours. For each the direction of the bias when known. Later sections point to it. Placing it last looks as though it were found last.

## Figures

Distributions rather than averages. Axis from zero for counts, log where said. A time series shows gaps as gaps. Name the week. Figure text 9 point or larger. Legible without colour: patterns and markers. Include one figure of raw evidence (a trace, a message exchange, a log excerpt) to let the reader see what the machine saw.

## People and operators

Name an operator only if the point requires it and the ethics section explains it. Do not make a country a synonym for its users. Use varied, gender-neutral names in examples, and avoid charged terms. The call has guidelines for both.

## Short papers

One claim, its evidence, its limit, its consequence. No survey of the field. If it is vision, say which measurement would prove it wrong.

## Generative AI while writing

For small portions (phrases or sentences) a footnote saying that AI generated it. For larger text, graphics, and other content the Generative AI appendix, with tools and versions. Keep the log from the first day.

## Output

```text
[IMC prose] full / short
[Observed / infer / conclude] mixed sentences fixed <n>
[Rules] R1..R<n>, error stated
[Numbers with value, denominator, date, vantage] <n of n>
[What we cannot see] page <n>, before results
[Raw evidence figure] <x>
[AI footnotes] <n> · [Appendix log] current
```

## Reverify each cycle

- The footnote rule and style guidelines.
