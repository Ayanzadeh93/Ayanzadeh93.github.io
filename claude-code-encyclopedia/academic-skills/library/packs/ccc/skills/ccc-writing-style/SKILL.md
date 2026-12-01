---
name: ccc-writing-style
description: Use when writing the first ten pages of a CCC paper: importance, prior work, and key ideas at the level of a talk, with exact statements and honest difficulty. Does not check proofs.
---

# CCC writing style

Use this with the seminar behind you.

Call: https://computationalcomplexity.org/Archive/2027/cfp.html

## What the ten pages are

"A clear presentation of the merits of the paper, including discussion of its importance, prior work, and an outline of key technical ideas and methods used to achieve the main claims (similar to the content of a brief oral presentation)." Everything after is read at the committee's discretion.

Write them as a separate paper called "what we did and why it works". Copying the introduction and adding preliminaries wastes six of them.

| Pages | Content |
|---|---|
| 1 | Question, in a form that a theorist of another area can repeat. Main theorem, informal but true |
| 2 to 3 | Importance: what was believed, what it changes. Prior work as a table of bounds |
| 4 to 8 | Proof overview: simplest case complete, obstacle, idea, general case |
| 9 | Corollaries, limits, barriers |
| 10 | Open problems with the first step that fails |

## The overview

Take the smallest case that shows the idea: depth 2, one round, two players, a field of size two. Prove **that case completely** in a page. Then say what breaks in general, why the naive repair fails, and the new ingredient. A list of lemmas with their dependencies is not an overview.

Say where the difficulty was. "The main technical obstacle is" followed by something true is the sentence reviewers remember.

## Statements

Quantifiers in order, with dependence of constants. "For every k there is c such that for all large n" differs from its neighbours. Promise, uniformity, error, average or worst case, advice, randomness: in the statement. Informal versions must be true: weaken rather than blur.

Asymptotic notation: say what is held fixed. Hidden dependence on depth or on ε has sunk papers in the discussion.

## Human exposition

The changes of 2027 are meant to preserve high levels of human engagement, understanding, and exposition. AI use in ideas or writing is permitted and is not penalized. The standard is: correctness, readability, clarity. Text that is smooth and says nothing is easily recognized in a proof overview.

## Attribution

Proper attribution of ideas is demanded, beyond references: "this step is due to X, in another setting". Independent and concurrent work is named with dates and relation.

## Abstract

One or two paragraphs on the title page that summarize contributions. No citations of notation, no "we show several".

## Output

```text
[CCC ten pages] question repeatable by <outsider>
[Smallest case proved in full] page <n>
[Obstacle] <sentence> · [Naive repair fails because] <x>
[Statements] quantifiers, constants, uniformity explicit <n of n>
[Attribution of ideas] <n>
[Open problem with first failing step] <x>
```

## Reverify each cycle

- The definition of the first ten pages and abstract.
