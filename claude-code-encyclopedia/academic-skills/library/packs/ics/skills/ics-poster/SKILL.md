---
name: ics-poster
description: Use when preparing an ICS early-career or student research poster. Applies the 2026 poster call with its 300-word abstract, one-slide lightning talk, and PDF deadline. Does not shorten a full paper.
---

# ICS poster

ICS 2026 had a separate poster call for early-career researchers and students, open to anyone who feels early in their research career: https://dipsa-qub.github.io/ICS2026-webpage/students-early-career/call-for-posters.html

It is not a fallback for rejected papers, and accepted papers are talks.

## Rules, 2026

| Item | Rule |
|---|---|
| Title | Fewer than 20 words |
| Authors | Full names and affiliations (not anonymous) |
| Abstract | At most 300 words, descriptive, published on the website |
| Abstract due | 15 April 2026, moved from 28 February |
| Decision | 30 April 2026, moved from 29 March |
| Poster PDF and one lightning slide | 28 June 2026 |
| Presentation | Poster, and a lightning talk in the main track |

The size of the board was not on the page. Ask.

## The abstract

Three hundred words, published. Five parts, sixty words each:

1. The program and machine, with the time lost.
2. Why it is lost: the bound.
3. What you try.
4. What you have measured so far, with conditions.
5. What you do not know yet and would like to discuss.

It is public with your name. If a paper from the same work will be submitted double-blind, consider what the title and system name reveal, and choose another name there. The rules on prior work speak of papers in proceedings. A web abstract is not mentioned: ask the co-chairs if in doubt.

```bash
wc -w abstract.txt; head -1 title.txt | wc -w   # 300 or fewer; fewer than 20
```

## One slide, about a minute

One picture: the roof with two dots and an arrow, or the timeline with the gap. Name, poster number, and the question at the bottom. No list. Say: "this is the gap, this is why, come and tell me if you have seen it."

## The board

Left to right: **measure** (profile, machine table), **model** (five lines, prediction), **change** (the tiny case), **result** (prediction against measurement), **open** (blank space titled with your question).

The blank space is for visitors to write in. Senior people like to solve things. Let them.

Bring printed counters and a compiler report. People will want to see the assembly: have it ready on a tablet.

## First poster

Practice three openings, for an architect, a compiler person, and an application scientist. Ask who they are first. If you do not know an answer, write the question on the board with their initials. The mentoring program and travel grants have pages on the same site.

## Output

```text
[ICS poster] call <year, URL> · eligible: early career by own judgment
[Title] words <n under 20> · [Abstract] words <n of 300>, public
[Lightning slide] picture <x>, question <x>
[Board] measure, model, change, result, open: <ready> · size <asked>
[Later double-blind paper] name and title differ: yes/no
[Due] PDF and slide <date>
```

## Reverify each cycle

- Whether there is a poster call, its dates (both moved in 2026), and the board.
