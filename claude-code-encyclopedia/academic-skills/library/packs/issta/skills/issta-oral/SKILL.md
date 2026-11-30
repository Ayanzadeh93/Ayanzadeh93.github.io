---
name: issta-oral
description: Use when preparing an ISSTA talk in Singapore: one fault shown running, why tools stop, what was found and wrongly found, cost. Does not assume a slot.
---

# ISSTA oral

Use this in August for 7 to 10 September 2027.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers

## Unknown

No length or format on the pages read. Plan twelve minutes plus a four-minute version.

## Open a terminal, or pretend to

First slide: the program, an input, what happens. Wrong output, hang, crash. Ask what the audience would have run to find it. Then show, one by one, where each kind of tool stops. This takes two minutes and replaces motivation, background, and related work.

| Minutes | Content |
|---|---|
| 0 to 2 | Fault, and three tools that stop, each at its step |
| 2 to 3 | What one needs to know to go on |
| 3 to 7 | Idea, executed on this fault, as states and not as boxes |
| 7 to 8 | How we know that reports are true |
| 8 to 10 | Count table, then curve or precision |
| 10 to 11 | Where it loses, what it costs in minutes and money |
| 11 to 12 | Fault, fixed. Link |

Minute 7 is the one that others leave out.

## Show a false positive

One, in full, and laugh about it. Explain why the tool was convinced. It teaches the approach better than another success, and earns trust for the count table.

## Numbers

Speak denominators: "173 true of 214 reports, 61 confirmed by now". Update from the paper with a date if states have changed. Do not speak of speed without the budget.

## Live or recorded

Recorded at real speed with jumps marked. Live only for something under ten seconds. A fuzzer is never live. The terminal font has 28 points.

## LLM-based work

Show one prompt and one bad answer. Give the model with its date. Say what remains if the model is replaced: prepare the slide "pipeline without the model" since it is the first question.

## Questions to expect

1. Did you run ___?
2. How do you know they are bugs?
3. Was it in the training data?
4. Would it work for ___ language?
5. Why should a developer wait 24 hours?
6. Equal cost?
7. Are the mutants realistic?
8. Can I have the subjects?

Backups for 1, 3, 6.

## Maintainers

Thank projects by name. Never mock code on a slide. Some maintainers are in the room or watch the recording.

## Output

```text
[ISSTA talk] length <from program>, versions 12 / 4
[Fault] <x>, tools stop at <steps>
[False positive shown] <x>
[How we know] minute 7
[Loses] <x>, cost <x>
[Backups] other tool, contamination, equal cost
[States as of] <date>
```

## Reverify each cycle

- Program, length, recording.
