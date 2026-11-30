---
name: issta-poster
description: Use when presenting ISSTA work as poster or tool demonstration, if a track or workshop offers it. Lets visitors judge reports themselves. Does not invent rules.
---

# ISSTA poster

Use this after finding a host. On 30 November 2026 the 2027 site had research papers, journal-first, and workshops. It had no poster or tool track page, size, or date.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers

## Ask the visitor to triage

Testing people enjoy being tested. In the middle of the poster put four reports of your tool, each with code and message: two true, two false. Flaps cover the verdicts. Visitors decide, then look. You learn how readable reports are, and they learn what the tool sees.

```text
+----------------------------------------------------------+
| TITLE: what it finds that others do not, with a number   |
+---------------+----------------------------+-------------+
| one fault,    |  IS IT A BUG? (flaps)      | where three |
| 12 lines      |  A   B   C   D             | tools stop  |
+---------------+----------------------------+-------------+
| idea on the   |  counts: reported, true,   | loses on:   |
| same 12 lines |  confirmed, fixed, rejected| two subjects|
+---------------+----------------------------+-------------+
| run it: one command, minutes, licence      | cost        |
+----------------------------------------------------------+
```

Record their answers on a tally sheet. After fifty visitors you have an agreement figure, for your curiosity and not for a paper, unless it was approved as a study.

## Demonstration

Two subjects prepared: one on which it finds a fault within a minute, one on which it finds nothing. And a USB stick or link for theirs: "give me a repository". When theirs does not build, say so: it will often happen, and is the true state of the art.

No network needed. Model calls replayed from store, marked as replay. A reset command. Text of 24 points in the terminal.

## Text

Title with a verb. Code 24 points and above with a marked line. Colour plus symbol for true and false. Below 250 words apart from code.

## Before review

A poster of work that will be submitted under double-anonymous review reveals authors to the committee, which comes to this conference. Show the fault and the question, keep the name of the tool and the headline number, or wait.

Unfixed faults are not shown, also not simplified, if one can guess the project.

## Conversation

"What do you test?" Compiler people, web people, embedded people: each have another oracle problem. Ask for theirs. Collect: subject offered, oracle they use, reason they would not adopt. The third list is valuable: usually false positives, build effort, or time.

## Output

```text
[ISSTA poster] host <x>, size <given by>
[Reports with flaps] true <2>, false <2>
[Counts] include rejected
[Demo] finds / finds nothing / theirs; replay marked
[Unfixed] none shown · [Anonymity of next paper] <kept how>
[Collected] subjects <n>, oracles <n>, reasons not to adopt <n>
```

## Reverify each cycle

- Tool demonstration or poster calls.
