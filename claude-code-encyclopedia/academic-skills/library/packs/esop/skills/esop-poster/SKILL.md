---
name: esop-poster
description: Use when bringing ESOP work to the ETAPS poster or tool demo sessions, or a satellite workshop. Explains one construction to passers-by from four fields. Does not invent size rules.
---

# ESOP poster

Use this if you are offered a place or ask for one.

Joint call: https://etaps.org/2027/cfp/ · Call: https://etaps.org/2027/conferences/esop/

## Status

The joint call for 2027 states that poster and tool demo sessions are organized over the week. On 30 November 2026 the pages read gave no call, size, or deadline for them. Satellite events are on 10 and 11 April with separate rules. Ask the organizers, then print.

## A poster that can be walked through

Do not place the paper in columns. Make a path of five stations, each a drawing with a line of text:

```text
+-----------------------------------------------------------------+
|  QUESTION ABOUT A PROGRAM (title)                               |
+-----------+-----------+-------------+-------------+-------------+
| 1 program | 2 known   | 3 natural   | 4 idea,     | 5 what it   |
|           | method    | repair, and | drawn on    | gives, what |
|           | stops     | its counter-| the same    | it cannot   |
|           | here      | example     | program     |             |
+-----------+-----------+-------------+-------------+-------------+
| formal corner: one definition, one theorem, assumptions | DOI   |
+-----------------------------------------------------------------+
```

Same program in all stations, same colours for the same things. The formal corner is small: those who want it come close.

## Two entrances

A passer-by from TACAS enters at station 5 ("what can it verify"), one from FoSSaCS at the formal corner, one from iFS at station 1. Ask: "Do you come from tools, semantics, or engineering?" Begin there and walk towards the others.

## Tool demo

Three files: one that passes, one that fails with a good message, one empty. Works offline. A reset command. Show the message for the failing one, then repair it with the visitor. If checking takes over ten seconds, have something to say meanwhile, or a smaller file.

For a mechanization the demo is the statement: show the theorem, unfold definitions on request, print axioms. People enjoy to see `Closed under the global context`.

## Legible

Title from five metres, program from two. Code with at least 28 points, other text 24. Colours that differ also in grey. At most 250 words outside the formal corner.

## Unpublished work

A poster with names on work that will be submitted under double-blind review tells the community who the authors are. The ESOP rule asks for a good-faith effort in the submission. A workshop talk is normal, a published abstract becomes prior work. Decide before.

## Collect

Write down every program that visitors propose, with your answer: yes, no, open. The open ones are the research plan, and the no ones the limitations section.

## Output

```text
[ESOP poster] session <x>, size <from organizers>
[Stations] 5, same program <x>
[Entrances] tools / semantics / engineering rehearsed
[Formal corner] definition, theorem, assumptions
[Demo] pass, fail, empty; offline; reset
[Identity plan] <next submission>
[Programs proposed] yes <n>, no <n>, open <n>
```

## Reverify each cycle

- Calls for posters and demos, which appear late.
