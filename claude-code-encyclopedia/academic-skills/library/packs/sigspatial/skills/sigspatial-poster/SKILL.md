---
name: sigspatial-poster
description: Use when making a SIGSPATIAL poster for a short, demo, or TSAS paper. Applies the published size and ID rules and builds the board around a map. Does not produce the video.
---

# SIGSPATIAL poster

Use this for papers with a mandatory poster: in 2026, short papers from the research, applications, and short tracks, demos, and invited TSAS papers. An absent poster removes the paper from the proceedings.

Instructions, 2026: https://sigspatial2026.sigspatial.org/poster-instructions/

## Rules (2026)

- At most 36 inches wide by 48 inches tall, portrait.
- Title, authors, affiliations.
- Poster ID: a letter for the track (S short, R research, D demo, A applications, T TSAS) and a number, from the detailed program.
- Material to attach it is given at the desk.
- Three sessions with a lightning talk before each, and an optional one at the reception, for short and TSAS papers.
- Bring your own. Local printing was offered, with an order date.
- Demos: bring your own laptop and devices. Power may not be available.

Posters run beside other sessions, so the reception is when the whole conference can see yours. It is strongly encouraged.

## The map is the poster

Give it half of the sheet. It must work at three distances:

| Distance | They see |
|---|---|
| 4 m | One shape, one colour that is different, the title |
| 1.5 m | The question, the wrong answer, the right one |
| 0.5 m | Street names, numbers, uncertainty |

Around it, four small panels: the property (a sketch), the method (one figure), the evidence (strict split, naive baseline, interval), and where it fails (a second small map). Under it a line with data, date, coordinate system, and licence.

Title as an answer: "Two thirds of wrong nearest-station answers come from three missing bridges." Put in your own.

## People come with their city

They will ask "does it work in mine?" Prepare a printed sheet of results for all places tested, with the worst on top. Bring a pen and let them draw on a laminated outline what their city does differently. Photograph it: it is your next dataset's specification.

## Printing

36 by 48 inches is not A0. A file made for A0 will be scaled, and the scale bar stays right only if it is part of the drawing. Check small type after scaling. Convert colours for print: dark blues and purples merge.

Do not print exact homes, individual trips, or sensitive places. A poster is photographed.

## Demo version

Local tiles, local data, no network. A button that returns to the start. A visitor chooses the place, with three prepared ones in case they cannot decide. Two batteries.

## Output

```text
[SIGSPATIAL poster] ID <letter+number> · session <x> · reception <yes/no>
[Sheet] 36 x 48 in portrait, scale bar inside drawing
[Map share] half · readable at 4, 1.5, 0.5 m
[Panels] property, method, evidence, failure
[Sheet of all places] worst first
[Privacy check] done · [Data line] source, date, CRS, licence
[Demo] offline, reset, batteries
```

## Reverify each cycle

- Size, sessions, mandatory papers, and printing order date.
