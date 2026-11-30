---
name: icfp-poster
description: Use when showing ICFP work as a poster, at co-located workshops, or in a student competition if one is called. Gives visitors a hole to fill. Does not invent rules.
---

# ICFP poster

Use this when someone invites posters. On 30 November 2026 the 2027 site listed papers and artifacts as tracks and had no poster, student competition, or workshop page. Wait for calls, or write to the chairs.

Call: https://icfp27.sigplan.org/track/icfp-2027-icfp-papers

## A poster with a hole

```haskell
fuse :: (a -> b -> b) -> b -> Build a -> b
fuse f e (Build g) = _
```

Large, in the middle. "Fill it." Visitors of this conference cannot walk past a typed hole. Give them a pencil and a pad. While they write, they read the type, and have understood half of the paper. Then show three answers: the obvious, yours, and one that type checks and is wrong, with the law that tells them apart.

```text
+----------------------------------------------------------+
| A TYPE, AND A QUESTION                                   |
+-----------------+----------------------+-----------------+
| the program you |   fuse ... = _       | the law         |
| want to write   |   (pad and pencil)   | (why one of the |
|                 |                      | three is wrong) |
+-----------------+----------------------+-----------------+
| obvious | ours | type checks, wrong   | where it is used |
+----------------------------------------------------------+
| axioms, assistant, package, address                      |
+----------------------------------------------------------+
```

## For foundations

Replace the hole by a diagram with a missing arrow, or a calculation with a missing step. Same effect.

## For experience

Two versions of the same module, before and after, on two sheets, with bugs, months, and people below. Ask: "Which would you maintain?" Tally.

## Legible

Code of 30 points in a font where `l 1 I | 0 O` differ. Types bold. Colours that survive grey. Less than 150 words outside code.

## With a laptop

REPL with the file loaded, editor with holes on. Offline. Reset by one key. Keep what visitors typed: examples that surprise you go into the test suite.

## Students

If there is a student research competition, its call will give rules on authorship, abstract, and eligibility. Prepare the two-minute talk: type, hole, law, use. Judges ask what is yours and what was your advisor's. Have the sentence.

## Before submission

Double-blind holds until conditional acceptance. Talks and drafts are permitted, large publicity is not. A poster at the same community's meeting is a grey area: ask the chair if it is the paper of next February.

## Conversation

"What do you program in?" Write the type in their language on the pad. Differences between Haskell, OCaml, Scala, Agda, and Lean versions are often the next question of the paper. Note each, with a name, and write to them.

## Output

```text
[ICFP poster] host <call / workshop / SRC>, size <given>
[Hole] <type>, answers obvious / ours / wrong with law
[Code] 30 pt, distinguishable letters
[REPL] offline, reset, inputs saved
[Languages met] <list, differences found>
[Blindness of next paper] <asked / not affected>
```

## Reverify each cycle

- Calls for posters, SRC, and workshops.
