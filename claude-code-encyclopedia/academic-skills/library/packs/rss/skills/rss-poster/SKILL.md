---
name: rss-poster
description: Use when RSS assigns a poster or a demo station. Confirms the format before printing, and keeps the falsifiable claim readable. Does not build the talk.
---

# RSS poster or demo station

Use this only if the acceptance mail says poster or demo. A talk uses `rss-oral`.

No board size is stored. Open the presenter page before you print. Do not reuse an IROS or CVPR board.

Author page: https://roboticsconference.org/information/authorinfo

## What goes on it

Five blocks if it is a poster: the claim, what would falsify it, the platform, the result, and a way to follow up. A demo station needs the same claim on a sheet the visitor can read without the screen.

A QR code, if allowed, goes to the public paper.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Size copied from another conference | It does not fit | Rebuild at the confirmed size |
| The PDF scaled onto the board | Unreadable | Use the five blocks |
| A demo with no claim card | Visitors see a robot and not a result | Print the sentence |
| QR code to a private URL | The follow-up fails | Point at the public paper |

## Output

```text
[RSS poster] format confirmed: poster / demo / unverified
[Size] <dimensions or unverified>
[Claim visible without the screen] yes/no
[QR] none / public paper
```

## Reverify each cycle

- Poster versus demo, and the setup rules.
- Print or shipping deadline.
