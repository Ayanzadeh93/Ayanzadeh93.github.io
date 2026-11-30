---
name: cidr-experiments
description: Use when choosing the one experiment, measurement, or story that supports a CIDR argument. Favors decisive over complete and labels what is conviction. Does not build benchmarks.
---

# CIDR experiments

Use this to find the smallest evidence that changes a mind.

Call: https://www.cidrdb.org/cidr2027/cfp.html

## Decisive, not complete

Write the doubter's sentence: "That would never work, because ___." Design the one test whose outcome bears on the blank. Discard every experiment which would leave the doubter unmoved. Often what remains takes a week.

| Doubt | Decisive evidence |
|---|---|
| "Too slow" | A rough prototype of the slow path only, compared with a well-tuned real engine |
| "Nobody needs it" | A log, a survey of real queries, ten conversations described honestly |
| "Already exists" | A table of what existing systems refuse to do |
| "Too expensive" | A cost model with current prices, and the break-even point |
| "Does not scale" | Arithmetic with the limiting resource, checked at one large point |
| "Models hallucinate" | Failure rate on a task with checkable answers, and what the architecture does with failures |
| "Users would not trust it" | What happened when some did |
| "It is just X" | The query that X cannot express |

## Resourceful studies

One of the four invited kinds. Resourceful means obtaining evidence that nobody thought could be had: reading a thousand issue reports, buying time on competing clouds, reverse engineering a file format, replaying a decade of release notes as a benchmark. Methods must be plain enough that others can repeat them. State the sample, what was excluded, and how cases were judged, by two people if judgment was involved.

## Experience as evidence

Incidents with dates and effects. Numbers before and after. What you believed. Counter-cases: where the lesson did not hold. Ask the person who disagreed in the project to read this section.

## Prototypes

Say how many weeks it took and what is missing. A prototype in two weeks that shows the shape is a point in favour of the idea. Do not compare its best case with another system's defaults: one unfair bar will be the subject of all questions.

## Numbers from arithmetic

Back-of-envelope is a CIDR tradition. Show the envelope: inputs, sources, units, range. Vary the worst input by three times and say if the conclusion holds.

## Label

Three margin words help the reader: *measured*, *computed*, *believed*. Use them in sentences.

## What would prove you wrong

End with it. An experiment, a price, or a date. It is the most honest sentence a vision paper can have, and it invites collaboration.

## Output

```text
[CIDR evidence] doubt: <sentence> -> test: <x> -> outcome <x>
[Discarded experiments] <n>
[Prototype] weeks <n>, missing <x>, opponent tuned: yes/no
[Arithmetic] inputs sourced, worst x3: holds / not
[Labels] measured <n>, computed <n>, believed <n>
[Would prove us wrong] <x>
```

## Reverify each cycle

- The four kinds encouraged by the call.
