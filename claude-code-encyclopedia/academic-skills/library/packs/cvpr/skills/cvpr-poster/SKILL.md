---
name: cvpr-poster
description: Use when laying out a CVPR poster. Confirms the board size and the year's logo, then places one claim, one method figure, and a 60-second tour. Does not build the oral slides.
---

# CVPR poster

Use this for a poster session. An oral uses `cvpr-oral`. Content structure may follow `skills/shared/poster/`, then return here for the board.

## The board

Open the current CVPR poster instructions before choosing a size or a logo. Recent CVPR poster calls specified a landscape board of 84 inches wide by 42 inches tall, about 213 cm by 107 cm. Use that size only after the live page confirms it. The official logo changes every year. Do not reuse last year's file.

Keep a margin so the print shop does not clip the title. Export a PDF at the board size, not a scaled A4 and not a screenshot of the slides.

## What goes on it

Five blocks, in reading order: the claim, the problem in one line, the method figure, the main result, and a way to follow up. The method figure is the largest object. The claim is readable from about two meters. Anything smaller is a caption, not the argument.

One result, with the baseline named. Extra tables go behind a QR code only if the poster instructions allow a QR code. The QR target has to be the public paper or the released artifact, not a private drive.

Prepare a 60-second spoken tour that follows the five blocks, then a 3-minute version. Numbers in the tour come from the camera-ready PDF.

## What fails at the printer

| Finding | Result | Fix |
|---|---|---|
| Size copied from a different year or from another conference | The poster does not fit the board | Rebuild at the confirmed size |
| The paper PDF placed on the board and scaled | Unreadable from the aisle | Use the five blocks |
| Last year's logo, or a logo stretched out of proportion | The poster looks unofficial, and the call may require a specific file | Use the file from this year's page |
| Claim set in a caption size | People walk past | Move the claim into the title band |
| QR code to a private or anonymous URL | The follow-up fails, or it leaks a review link | Point at the public paper |
| Colors that carry the only distinction in the result | The result disappears in grayscale | Add labels |

## Output

```text
[CVPR poster] size confirmed: <dimensions and URL, or unverified>
[Logo] this year's file: yes/no
[Blocks] claim, problem, method, result, follow-up
[60-second tour] <five sentences>
[QR] none / public URL
[Export page size] <matches the board: yes/no>
```

## Reverify each cycle

- Board width, height, and orientation.
- The official logo file and any required title format.
- Whether QR codes are allowed.
- The print deadline and the file format the printer asked for.
