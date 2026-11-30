---
name: sigspatial-supplementary
description: Use when fitting a SIGSPATIAL paper into 10 pages with a 2-page appendix after the references, or cutting it to 4 or 3. Does not change the claim.
---

# SIGSPATIAL supplementary

Use this when the draft is long, or when a short acceptance arrives.

Call: https://sigspatial2026.sigspatial.org/research-submission.html · Camera-ready: https://sigspatial2026.sigspatial.org/camera-ready.html

## Where things may stand (2026)

1. Body, at most 10 pages.
2. References, not counted.
3. Appendix, at most 2 pages, **after** the references, marked as such.

Submissions over the limits are desk-rejected without review. An appendix before the references is body. The camera-ready page describes the appendix as additional information to justify claims, such as proofs, or results that further illustrate claims from the experiments. So no claim may live only there.

## Good appendix material

Proofs of lemmas whose statements are in the body. Larger versions of maps. Per-city tables. Parameters of geometry operations. A third grid size. Not: related work, the definition of the problem, the split, or the main ablation.

## Getting to ten

- One running example map, reused, in place of four.
- Symbols: a table of eight in place of a page of definitions.
- Replace the general system architecture with the one component that is new.
- Datasets as a table with extent, count, interval, and licence.
- Two-city plots side by side, sharing axes.
- Pseudocode only where it is not ordinary.
- Drop any baseline dominated everywhere, with a sentence.

Alterations to the template to gain space are grounds for desk rejection. So is a single-column build, which some class options cause.

## Ten pages to four

The committee may accept a full submission as a short paper: 4 pages including references, presented by poster and lightning talk. Cut like this:

| Keep | Drop |
|---|---|
| The place and question, a quarter page | General motivation |
| The property and the idea, one page | Alternatives considered |
| One theorem or algorithm, stated | Proofs, with a link to the full version |
| One experiment with the strict split | Other datasets |
| One map or plot | The rest |
| Twelve references | Forty |

A full version on a preprint server can carry the rest. Check it does not hinder a later journal submission.

## Four pages to three

Authors of short papers could, in 2026, ask by 24 August to publish a 3-page poster instead, which is outside the article fee. After that date the paper stays at four and the fee applies. Decide within a week of the decision.

## Output

```text
[SIGSPATIAL space] body <n> of 10 · appendix <n> of 2, after references
[Only in appendix] no claim / <claim -> moved>
[Cut] <list>
[Short version] 4 pages incl. refs: plan <ok> / 3-page poster request <date>
[Template] unaltered, two columns
```

## Reverify each cycle

- Limits by track, and the poster option with its date.
