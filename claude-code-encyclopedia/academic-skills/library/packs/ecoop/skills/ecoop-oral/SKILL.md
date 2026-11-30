---
name: ecoop-oral
description: Use when preparing an ECOOP talk in Turin: one program, the rule that changes, what programmers may rely on, what they lose. Does not assume a slot length.
---

# ECOOP oral

Use this three to four weeks before 28 June 2027.

Call: https://2027.ecoop.org/track/ecoop-2027-technical-papers

## What was published

Conference 28 June to 2 July 2027, Turin. The call and the artifact page give no talk length, and the program was not up on 30 November 2026. Prepare a 15-minute core with two optional blocks.

## Program first, title second

Open with the program on the table, before the title slide. Ask: "Is this all right?" Give the room five seconds. Then show what today's tools say. The audience writes programs, and this is the fastest way to their attention.

| Block | Minutes | Content |
|---|---|---|
| Program and surprise | 2 | The question above |
| Why it is hard | 2 | The repair everyone thinks of, and its own failing program |
| Idea | 2 | In words, on a drawing |
| The one rule | 3 | New premise in colour, run on the program |
| What you may rely on | 1 | Theorem as a sentence to a programmer |
| Evidence | 3 | Code by other people, with what had to change |
| What you lose | 1 | A reasonable program now rejected or slower |
| Close | 1 | First program again, answered |

Optional blocks: the delicate proof case, the implementation trick.

## One rule on one slide

Inference rules are unreadable when they appear complete. Build it: conclusion, familiar premises, then the new premise. Beside it the program with the matching part highlighted. Two rules on slides are the maximum. The other thirty-eight are in the paper.

## Live code

If you show the tool live, prepare the files, the font, a recorded copy. Show an error message: for language people it is the user interface. Type nothing that could be pasted.

## Categories

Replication: start with the claim you tried to validate, show the two results on one axis, then differences of context. Experience: start with the thing that hurt. Pearl: derive it, do not present it. Brave new idea: state the bet and take a vote.

## Questions

Make backup slides for:

1. How does it interact with inheritance, generics, exceptions, threads?
2. Why not encode it in ___?
3. Is inference decidable and how slow is it?
4. What did you trust? (Axioms, compiler, solver)
5. What did people find hard?
6. Could this be in ___ language next year?

For 1 have a table: works, rejected, unknown.

## Rehearse

Once for a person who programs but does not prove. They must be able to say the sentence of the theorem. Once for someone who proves: they look for the rule being oversimplified.

## Output

```text
[ECOOP talk] core 15 min, optional <two>
[First slide] program, question
[Rules shown] <n of max 2>, new premise built last
[Theorem as sentence] <x>
[What you lose] <program>
[Backups] interaction table, <n of 6>
[Tested on] programmer <who>, prover <who>
```

## Reverify each cycle

- Program, length, presentation format.
