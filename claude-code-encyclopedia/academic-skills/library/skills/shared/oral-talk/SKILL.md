---
name: oral-talk
description: Turn a conference paper into a timed oral or spotlight talk. Use when the user has a paper and a slot at NeurIPS, ICML, ICLR, CVPR, ICCV, ECCV, ACL, EMNLP, CHI, or a similar venue.
---

# Oral talk

## When to use

The user needs a talk, not a poster and not a new paper. The paper already exists, even as a draft.

## When not to use

- Poster layout: use `skills/shared/poster/`.
- CVPR print size and logo: use `packs/cvpr/skills/cvpr-poster/`.
- Page limits, anonymity, or rebuttal rules: use the venue checklist under `skills/<field>/<venue>/`.

## Workflow

1. Lock three facts before writing slides: the slot length, who is in the room, and the one sentence a listener should repeat afterward.
2. Build this arc and no other: problem, why the obvious approach fails, the idea, the evidence, the limit, the takeaway.
3. Budget slides to the slot. After the title and the closing slide, plan about one content slide per minute. A 5-minute spotlight is a title, one method figure, one result, and a close.
4. Write slide titles as claims ("Depth helps until the map is wrong"), not topics ("Experiments").
5. Put the method in one figure. If the figure needs a paragraph, the figure is not ready.
6. Show one comparison that supports the claim. Do not tour every row of the table.
7. Match the evidence to the field:
   - Vision: the method figure and a qualitative failure case.
   - ML: the main table and what was held fixed.
   - HCI or accessibility: who was in the study, what they did, and one result in their terms.
8. Keep a short backup set for questions you can already predict. Do not present those slides.
9. Spend the last 30 to 60 seconds on the sentence from step 1. Stop when the time is over.

## Output

- The one-sentence claim.
- A timed slide list: title, claim, what is on the slide, seconds.
- Three likely questions and a one-line answer for each.

## Do not

- Invent numbers, ablations, or user quotes that are not in the paper.
- Open with a history of the field.
- Read the slide text aloud.

## Sources

Rewritten from the talk-structure workflow in the academic-slides skill. This file is not a copy of that skill.

- https://github.com/EvoScientist/EvoSkills
