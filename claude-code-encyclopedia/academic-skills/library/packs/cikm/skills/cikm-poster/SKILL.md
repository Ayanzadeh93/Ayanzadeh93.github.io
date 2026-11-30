---
name: cikm-poster
description: Use when preparing a CIKM poster. Applies the published 2026 rules on A0 portrait, session hours, and a designated presenter, with a layout for three audiences. Does not write the talk.
---

# CIKM poster

Use this if your paper has a poster slot. Short papers are described as particularly suited to posters. Look at the program for yours.

Instructions, 2026: https://cikm2026.diag.uniroma1.it/poster-instructions-and-printing/

## Rules, 2026

- A0, 84.1 by 118.9 cm, portrait, not landscape.
- Sessions on the three main days, 2:00 to 3:30 PM.
- Mounting material provided. Times for mounting and removal in the program.
- A designated presenter (author, co-author, or proxy) stands at the assigned place during the session.
- Local print shops listed, with order dates several days ahead, and a paid service to collect posters at the venue.

Nothing on the page about glossy paper, fabric, or text size. Those are your choice.

## Three lanes

Portrait A0 gives three lanes side by side, each 25 cm wide, under a common head:

| Lane | For | Content |
|---|---|---|
| Left | Retrieval | The item, the wrong and the right result, quality plot, human check |
| Middle | Everyone | The idea, drawn on the item, large |
| Right | Data and knowledge | Cost, updates, scale. Precision by type |

The head has a finding in one sentence and a scatter of quality against cost. The foot: where it fails, GenAI use in one line, link and code.

Visitors enter at the lane they know and cross to the middle. Number nothing: there is no order.

## After lunch

The hour is after lunch, and people come in pairs. Ask where each is from, and tell the story of the item twice, once per lane. Keep to ninety seconds before asking them something. "What would you index here?" works for all three communities.

## Evidence on demand

A folder with: the manifest of steps, the annotation guide, ten random items with system outputs (not selected ones), the price list of runs. Random items disarm doubts faster than plots.

## Privacy

Printed examples from logs or knowledge bases may concern real persons. Replace names, and say that they are replaced. Licences of quoted documents apply to posters.

## Printing far from home

Send the file by the shop's date. Take it on a stick, and also a version in A3 to hand out. A0 at 150 dpi is enough for text and vector plots. Check the PDF's page size:

```bash
pdfinfo poster.pdf | grep 'Page size'   # A0 portrait is about 2384 x 3370 pts
```

## Output

```text
[CIKM poster] session <day, 14:00-15:30>, place <x>
[A0 portrait] page size checked, printed by <shop/date>
[Head] finding + scatter · [Lanes] retrieval, idea, data and knowledge
[Foot] failure, GenAI line, link
[Folder] random items, guide, manifest, costs
[Privacy] names replaced · [Presenter] <author/co-author/proxy>
```

## Reverify each cycle

- Size, orientation, hours, and printing dates. They depend on the venue.
