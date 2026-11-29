---
name: assets-poster
description: Use when laying out an ASSETS poster. Confirms the board size, then places one access claim, the people, and a 60-second tour that can be spoken. Does not build the talk.
---

# ASSETS poster

Use this for a poster or demo. Confirm you are on the poster track. A technical paper uses `assets-oral` if it was accepted as a talk.

Open the current poster instructions before choosing a size or a logo. Do not reuse another conference's board. Recent CVPR boards are not ASSETS boards.

## What goes on it

Five blocks: the claim, who it is for, the barrier, the result, and a way to follow up. The claim is readable from about two meters. Anything smaller is a caption.

The poster is a visual. The tour is spoken. Prepare 60 seconds that do not depend on the listener reading the board, then a 3-minute version. Do not point at a QR code as the only way to get the paper. Say the title.

A QR code, if the instructions allow one, goes to the public paper, not to a private drive and not to uncleared recordings.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Size copied from another conference | It does not fit the board | Rebuild at the confirmed size |
| The paper PDF scaled onto the board | Unreadable | Use the five blocks |
| Claim that people were cured | The poster repeats a frame the paper should not use | Use the camera-ready claim |
| QR code to a private or review URL | The follow-up fails or leaks the review | Point at the public paper |
| No spoken tour | The poster only works for people who can read it up close | Write the 60 seconds |

## Output

```text
[ASSETS poster] size confirmed: <dimensions and URL, or unverified>
[Blocks] claim, people, barrier, result, follow-up
[60-second tour] <five sentences that stand without the board>
[QR] none / public paper
```

## Reverify each cycle

- Board size, orientation, and logo.
- Whether posters are archived, and the word limit if they are.
- The print deadline.
