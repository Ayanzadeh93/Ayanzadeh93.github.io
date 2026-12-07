---
name: icdar-oral
description: Use when preparing an ICDAR talk: in-person duty, no-show rules, showing document images legibly on screen, competition and journal track talks. Does not make the deck.
---

# ICDAR oral

## What the pages say

Accepted conference papers must be presented in person by an author to be included in the proceedings. Journal track papers are allocated an oral slot. Selected competitions get an oral presentation in a dedicated session, and every accepted competition paper is presented as a poster. The programme page says the programme will be available in 2027; talk length and equipment are not yet stated.

IAPR frowns on no-shows. If something urgent stops you, tell the organisers as early as possible, or afterwards with the reason if warning was impossible.

## The projector is hostile to documents

A full page projected in a hall is a grey rectangle. So:

- Show crops of a few lines, large.
- Animate a zoom from the page to the region once, to set context, then stay zoomed.
- Boost contrast of faded originals for the slide, and say that you did.
- Overlay predictions in two strongly differing line styles, not only two colours.
- Put the transcription under the image, with errors marked.

## A talk with one thread

Pick a single example page and follow it through: why it is hard, what the baseline outputs, what your method does at each step, what it still gets wrong. Audiences remember the ledger or the receipt better than the architecture.

| Part | Share of time |
|---|---|
| The page and the problem | 20% |
| Why current approaches fail on it | 15% |
| Method | 30% |
| Results and failure cases | 30% |
| What to take away | 5% |

## Scripts the audience cannot read

Give a transliteration or gloss and the reading direction. Highlight the characters that are confused, and show why they look alike.

## Numbers on slides

One comparison per slide. "CER from 7.2 to 5.1 on unseen writers" (illustration) in large type beats a twelve column table.

## Questions to expect

- "What happens on a collection you did not train on?"
- "How much annotation does a new collection need?"
- "Did you try a general multimodal model?"
- "How does segmentation error propagate?"

Prepare a backup slide for each.

## Logistics

Embed fonts for non-Latin text, or flatten those examples to images, and test on a machine that is not yours. Carry a PDF copy as fallback.

## Rights on the big screen

Permission to use an image in a paper may not cover recording or redistribution of slides. Check archival terms for any scan you show.

## Output

```text
[Talk] length <from programme or unknown>
[Example page] <which>
[Legibility] tested from back of a room yes/no
[Backups] <questions>
```

## Reverify each cycle

- Slot length, equipment, presentation conditions.
