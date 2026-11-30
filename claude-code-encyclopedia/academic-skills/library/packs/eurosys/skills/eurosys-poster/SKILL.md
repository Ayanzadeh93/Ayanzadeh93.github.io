---
name: eurosys-poster
description: Use when making a poster or a demo table for EuroSys or its workshops, or when a paper's poster is requested. Shows mechanism and limit at a glance. Does not invent a poster track.
---

# EuroSys poster

Use this if the program or a workshop asks for one.

Call: https://2027.eurosys.org/cfp.html

## First find the rule

The 2027 call for papers names no poster track, size, or deadline, and the menu of the site read on 30 November 2026 listed papers, workshops, and artifacts as calls. Workshops run on Monday 19 April 2027 and have rules of their own. Write to the organizers before printing. Until then prepare content, not a size.

## One picture in the middle

A systems poster fails when it is the paper in columns. Use one large drawing of a request moving through the system, old path in grey and new path in colour, numbers on the edges: microseconds, bytes, messages. Everything else explains this picture.

```text
+--------------------------------------------------------------+
| Title: what you can now do, as a sentence                    |
+----------------+-----------------------------+---------------+
| Who has this   |                             | Cause plot    |
| problem, how   |   request, old vs new path  | Effect plot   |
| large          |   numbers on the edges      | Limit plot    |
+----------------+-----------------------------+---------------+
| Assumption dropped | When not to use it | Run it: link, 5 min|
+--------------------------------------------------------------+
```

## Three distances

Four metres: title and the picture's difference. Two metres: axis labels and edge numbers. Half a metre: conditions, machine, baseline version. Print a quarter of it at full scale and walk away from it.

## Three minutes of talk

"Who builds or runs ___?" Then begin where the answer is. For storage people start at the log, for ML people at the trace. End with the limit plot and wait: the best conversations begin with "in our case it would lose, because".

## Demo

If you bring a machine: no network needed, a script that resets everything in ten seconds, a terminal font readable from two metres, and a recorded run for when it breaks. Show the failure case live, since it is more convincing than the speed.

## A poster of unfinished work

Say which parts are measured, emulated, planned. Use three different edges for them. Remember the rules on concurrent submission and anonymity: a poster of a paper that will be submitted in the next cycle shows title, name, and authors to the future committee. The call permits talks and non-peer-reviewed publication, and asks for a different title and name in the submission.

## Take away

A card with the assumption sentence, the limit, and the archive DOI. Count questions by kind during the session. They are a free review of the next paper.

## Output

```text
[EuroSys poster] asked by <program/workshop>, size <from organizers>
[Title sentence] <what can be done now>
[Picture] old/new path, edge numbers <n>
[Plots] cause, effect, limit
[Three distances] checked on paper
[Measured / emulated / planned] marked
[Anonymity plan for next submission] <title and name differ>
[Questions collected] <n by kind>
```

## Reverify each cycle

- Whether a poster session exists, its size, and its call.
