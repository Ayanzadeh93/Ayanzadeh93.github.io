---
name: acmmm-poster
description: Use when ACM Multimedia assigns a poster. Confirms the board before choosing a size. Does not build the talk.
---

# ACM Multimedia poster

Use this only if the program gives you a poster. Do not use it for the talk.

Demo and video papers are 2 pages in the 2026 snapshot. A poster, if the track has one, is not that PDF pasted onto a board. No board size is stored.

## If the program gives you a poster

Stop if it does not. Do not invent a board.

1. Read the board size. Portrait and landscape are different files.
2. Five blocks: claim, problem, method or theorem, result, follow-up.
3. The result is the one in the camera-ready paper. Not a new number.
4. A QR code, if you use one, points at a page you will leave up. No author URL was allowed in the review PDF just because the poster is public.

## Risks

| Finding | Result | Fix |
|---|---|---|
| No board size on the current page | You will print the wrong file | Wait for the instructions |
| The paper's pages tiled onto the board | Unreadable | Rewrite as five blocks |
| A result that is not in the camera-ready paper | You are presenting work that was not accepted | Remove it |

## Output

```text
[ACM Multimedia poster] yes/no
[Board size] <size or not posted>
[Blocks] claim, problem, method, result, follow-up
[Not in the paper] none
```

## Reverify each cycle

- Whether this year has a poster for your track.
- The board size and the orientation.
