---
name: icfp-oral
description: Use when preparing an ICFP talk in Nijmegen: a type, a pause, a surprise; pearls derived live; experience reports possibly shorter. Does not assume a slot.
---

# ICFP oral

Use this in September for 26 September to 1 October 2027.

Call: https://icfp27.sigplan.org/track/icfp-2027-icfp-papers

## Known

ICFP in Nijmegen, Van der Valk Hotel. Each accepted Experience Report is presented, and authors of reports may be asked to give shorter talks, depending on numbers. Other lengths were not stated. Prepare fifteen minutes and eight.

## The audience predicts

Show a type. Wait three seconds. People write the function in their heads. Then show yours. If it is theirs, they are with you. If not, they want to know why. A talk is a sequence of such pauses. Plan four.

| Minute | Paper | Pearl | Report |
|---|---|---|---|
| 0 to 2 | Program you want to write | The puzzle | What we had to build |
| 2 to 5 | Its type today, and why it fails | First solution, and why it is ugly | Why FP, honestly |
| 5 to 9 | New idea, by small change | Calculate | What happened, with the bad month |
| 9 to 12 | Law or theorem, in words | The surprise | Before and after |
| 12 to 14 | Where it runs, what it costs | One more consequence | What we would tell you |
| 14 to 15 | The first program | The puzzle in one line | When not to |

## Live code

This room forgives typing errors and loves editors with holes. If you do it: font 30, prepared file with stages, a key that jumps to the next stage, and slides as fallback. Never compile dependencies. Type-directed development on stage is the best form for a pearl.

## Rules and proofs

One inference rule at most, read aloud as a sentence. A proof only as a picture: what decreases, what is preserved. "It is mechanized in Agda, two axioms" is one sentence, with the axioms named.

## Pearls

Entertain. Leave out half of what is in the paper. End on the surprise and stop before the time. Do not explain the joke.

## Reports

Dates, sizes, people. Show a piece of real code including its warts. Say what failed. Practitioners in the room decide whether you are credible by the second number.

## AI use

If tools wrote proofs or code expect a question. Answer by the section in the paper: what, how checked, who understands it.

## Questions

1. Does it work with laziness, effects, exceptions, dependent types?
2. Is it just ___? (Have the encoding and the place where it breaks.)
3. Inference?
4. Performance?
5. Why not ___ language?
6. Which axioms?
7. Can I use it on Monday?

"Is it just" is a compliment here. Answer with joy if it nearly is.

## Output

```text
[ICFP talk] slot <from program>, versions 15 / 8
[Pauses] types shown <4>
[Live] stages <n>, fallback ready / slides only
[Rule] <0 or 1>, spoken as <sentence>
[Is it just ___] encoding breaks at <x>
[Bored] test listener: never / at minute <n>, cut
```

## Reverify each cycle

- Program, lengths, recording.
