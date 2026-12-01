---
name: ccc-oral
description: Use when preparing the CCC talk of 15 to 45 minutes, allotted by the committee, for complexity theorists in Seattle. Proves the smallest case and shows the obstacle. Does not shorten the paper.
---

# CCC oral

Use this in June for 19 to 22 July 2027.

Call: https://computationalcomplexity.org/Archive/2027/cfp.html

## Slot

Authors are expected to present. The committee determines times between 15 and 45 minutes. You already have a talk of 25 to 30 minutes on video. Prepare three lengths of the same talk.

| Part | 15 min | 30 min | 45 min |
|---|---|---|---|
| Question and why | 3 | 4 | 5 |
| Theorem and table | 2 | 4 | 5 |
| Smallest case | 5 | 10 | 12, full |
| Obstacle and idea | 3 | 7 | 12 |
| General case sketch | 0 | 2 | 6 |
| Limits, open problem | 2 | 3 | 5 |

## One proof

People come for an idea which they can take home. Prove something completely, be it tiny. Write it step by step, slides as a board. At the end of the smallest case stop and say: "That is the whole idea. The rest of the paper is about why this does not work in general".

## Statement slide

Exact quantifiers, read aloud in order. Then the picture: what is the adversary allowed, what do we choose first. Keep the statement in a corner for the rest of the talk.

## Table slide

Two or three rows with the new one highlighted, upper bound below. No more.

## Barriers

One sentence: "It does not relativize because of this step", pointing at the step.

## What not to show

Preliminaries, notation lists, all corollaries, the full parameter calculation. If asked: backup slides.

## Audience

Half know your line, half do quantum, proof, or communication complexity. Say what a "gadget" or "certificate" is in five words. Students sit at the front: look at them.

## Questions

1. Does it relativize? Naturalize? Algebrize?
2. What is the best you could hope for with this method?
3. Is the assumption necessary?
4. Derandomized? Explicit? Uniform?
5. Constant depth or growing?
6. Does it lift?
7. Relation to <paper of last week>?

Say "I do not know" without decoration. Offer the first step that fails.

## AI

If the statement mentions tools, someone may ask. Say what it did and how you verified it, in two sentences.

## Output

```text
[CCC talk] slot <n>, versions 15/30/45 ready
[Proved completely] <smallest case>, minutes <n>
[Statement] quantifiers aloud, stays visible
[Obstacle] <sentence>
[Backups] parameters, barriers, concurrent work
[Open problem] with first failing step
[Rehearsed with] student <who>: could repeat the idea <y/n>
```

## Reverify each cycle

- Time allotted and recording.
