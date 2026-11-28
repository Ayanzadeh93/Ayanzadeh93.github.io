---
name: vis-poster
description: Use when IEEE VIS assigns a poster. Confirms the board, then places the encoding, the task, and one result. Does not use the full-paper checklist for a poster track.
---

# IEEE VIS poster

Use this only if the acceptance is a poster. A full paper's talk uses `vis-oral`. Poster calls are separate. Open that call before you reuse any full-paper rule.

No board size is stored. Do not reuse a CVPR or CHI board.

Full-paper guidelines, for contrast only: https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines

## What goes on it

The encoding has to be the largest thing on the board. Five blocks: the task, the encoding, who tried it or that nobody did, the result, and a way to follow up. The task is readable from about two meters.

A QR code, if the instructions allow one, goes to the public paper.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| This is a full-paper oral and you are printing a poster anyway | Wrong artifact | Use `vis-oral` unless the mail says poster |
| Size copied from another conference | It does not fit | Rebuild at the confirmed size |
| The encoding is a small inset | The poster hides the contribution | Make it the largest figure |
| "Users preferred it" and nobody tried it | The poster overclaims | Use the paper's wording |
| QR code to a review URL | The follow-up leaks or fails | Point at the public paper |

## Output

```text
[VIS poster] track confirmed: yes/no
[Size] <dimensions or unverified>
[Encoding is the largest figure] yes/no
[Who tried it] <stated accurately>
[QR] none / public paper
```

## Reverify each cycle

- The poster call, including word limits if the poster is archived.
- Board size and the print deadline.
