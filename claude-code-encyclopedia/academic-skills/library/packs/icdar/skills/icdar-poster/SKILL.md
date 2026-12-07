---
name: icdar-poster
description: Use when designing an ICDAR poster for a paper or competition report: size to be confirmed, document crops at readable scale, demo on a tablet. Does not print.
---

# ICDAR poster

## Size and sessions

The pages read on 2026-12-07 announce poster exhibitions but give no board dimensions, orientation or session times. Wait for the instructions. Design on a flexible grid that can go portrait or landscape.

There is a best poster paper award, and competition papers must be presented as posters.

## Let the material speak

Document posters have an advantage: the data is interesting to look at. Give one large image at the centre, at a size where individual strokes are visible, with your output beside it. Visitors stop for a damaged manuscript far more readily than for a block diagram.

## Layout

| Region | Content |
|---|---|
| Head | Title and a one-line finding |
| Left column | The problem, with a marked crop |
| Centre | Before and after on the same page |
| Right column | Method sketch and one table |
| Foot | Failure case, link, contact |

## Competition posters

State the task, the data size, the number of teams, the metric, the ranked results and what separated the best entries from the rest. Include a typical error that all systems made; it is the most useful thing on the board.

## Print resolution

Scanned crops blown up to poster scale pixelate. Check the effective resolution:

```bash
command -v pdfimages >/dev/null || { echo "STOP: pdfimages missing"; exit 1; }
pdfimages -list poster.pdf 2>/dev/null | awk 'NR>2 && $13+0<150 {print "LOW ppi: page "$1" image "$2" at "$13}' || echo "STOP: cannot read poster.pdf"
```

150 pixels per inch is my working threshold, not a conference rule. Enlarge from the original scan, never from the paper's compressed figure.

## Interaction

A tablet that lets a visitor photograph a page and see the output is persuasive, provided it runs offline and you delete their images. Prepare a few printed samples for them to photograph.

## Talking through it

Open with the page: "Can you read this line? Neither could the baseline." Then the idea in two sentences, the number, and the case where it still fails.

## Travel

A fabric print or a tube both work for a long flight to Kuala Lumpur. Keep the PDF on a drive for a local reprint.

## Output

```text
[Poster] size <pending>, orientation <pending>
[Hero image] <crop, ppi>
[Finding] <sentence>
[Demo] offline yes/no
```

## Reverify each cycle

- Dimensions, session schedule, award categories.
