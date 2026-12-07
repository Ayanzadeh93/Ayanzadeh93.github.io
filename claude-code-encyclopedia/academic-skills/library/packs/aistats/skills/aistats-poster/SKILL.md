---
name: aistats-poster
description: Use when designing the poster every accepted AISTATS paper presents, including journal-track posters: result sentence, assumptions box, one theory plot, and a spoken tour. Does not assume board dimensions.
---

# AISTATS poster

## Everyone brings one

Every accepted proceedings paper is presented as a poster, whether or not it also has a talk. Journal-to-conference papers are shown as posters too. The pages read on 2026-12-07 do not state poster dimensions, orientation or printing services; do not print before the chairs say.

## The one-line result

The largest text after the title should be a finding, not a topic. Invented illustration: "Reweighting fails once the density ratio is unbounded; clipping restores a root-n rate." A passer-by decides on that line whether to stop.

## Layout

| Panel | Holds |
|---|---|
| Problem | a small picture of data and goal |
| Assumptions | boxed, numbered, short |
| Result | theorem in words plus the key inequality |
| Method | pseudocode of at most ten lines |
| Evidence | predicted versus measured, one real example |
| Limits | one or two honest lines |
| Contact and links | paper, code, authors |

Read order should be obvious: columns left to right, numbered if in doubt.

## Mathematics on a poster

- One displayed formula per panel at most.
- Typeset with the same symbols as the paper so questions do not stall.
- Replace constants with order notation and say so.
- No proofs. Keep a printed appendix page or a tablet for the visitor who wants one.

## Figures

Export as vector graphics. Axis labels at a size readable from two steps away. Distinguish methods by line style as well as colour. Delete legend entries for methods you do not discuss.

## The ninety second tour

1. The question, in a sentence a first-year student follows.
2. Why the natural approach fails, pointing at the picture.
3. Your fix and the guarantee.
4. The plot that shows it holds, and where it stops holding.

Then ask the visitor what they work on and adjust. Co-authors should agree on this tour and take turns.

## Journal-track posters

The audience has probably not seen the paper because it appeared in a journal. Say where and when it was published, link the journal page, and choose the single result from a long article that a conference crowd can use this year. Do not shrink the article's sections onto the board.

## Output

```text
[Poster] size <from chairs or unknown>
[Result line] <sentence>
[Panels] <list>
[Tour] four sentences drafted yes / no
```

## Reverify each cycle

- Board size and session instructions.
