---
name: esa-supplementary
description: Use when organising the ESA appendix: what stays inside the 500 counted lines, what moves out, how to mark the appendix, and what survives publication. Gives placement rules. Does not shorten for you.
---

# ESA supplementary

## The appendix rules

From the 2026 call:

- Proofs omitted because of the line limit must be placed in an appendix.
- The appendix may even contain an entire full version.
- The committee reads it at its discretion.
- Appendices of accepted papers are not published in the proceedings.
- The excluded appendix is a clearly marked one.

Call: https://algo-conference.org/2026/esa/

"Must" matters: a theorem whose proof is neither in the body nor the appendix is a theorem without proof.

## Mark it unmistakably

Use `\appendix` after the references, and give it a heading that cannot be mistaken for body text. Check the line numbers in the margin: the class should stop adding to the counted total where you intend. Read the class documentation about line counting before relying on it.

## What goes where

| Content | Body | Appendix |
|---|---|---|
| Main theorems and key lemmas, stated | yes | restated |
| The conceptual step of the main proof | yes | |
| Standard probabilistic estimates | | yes |
| Remaining cases after a representative one | | yes |
| Experimental setup needed to read results | yes | |
| Per-instance tables | | yes |
| Parameter tuning study | one line | yes |
| Anything the reader of the proceedings needs | yes | not enough |

The last row follows from non-publication. If a definition, a table or a caveat must reach readers of the final paper, it has to fit in the final body or in a public full version.

## Test the body alone

Print the paper without the appendix. Circle every "see Appendix". For each, ask whether the surrounding text still lets a reader believe the claim. Two or three circles on routine steps are fine. A circle on the core lemma is not.

## Full version as appendix

When the full version is long, add a short table at its start mapping body statements to full-version sections. Reviewers who want one proof should find it in seconds. Produce both from shared source files so a correction cannot land in one only.

## Track E extras

Large tables belong in the appendix only if the body has the aggregated view. A reviewer should never need the appendix to learn whether you won. Code and data cannot live in a PDF; link them. Since review is single-blind, a named repository is acceptable.

## Track S

Resist using an appendix. A simple proof that needs one is hard to defend as simple. If the appendix holds the original proof for comparison, say that it is there for convenience and cite it properly instead of copying text.

## After acceptance

Move the appendix content to a public full version before the camera-ready is due, so the final paper can cite it by a stable identifier.

## Output

```text
[Appendix] marked: yes/no, starts after references
[Omitted proofs] <all present / missing list>
[Body alone] convincing: yes/no
[Readers need after publication] <items and where they will live>
```

## Reverify each cycle

- Appendix publication, reading policy, what is excluded from the count.
