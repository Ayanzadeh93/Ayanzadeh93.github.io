---
name: usenix-security-oral
description: Use when cutting an accepted USENIX Security paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster.
---

# USENIX Security oral

Use this after the session type is known. A poster, if you have one, belongs to `usenix-security-poster`.

Confirm the minutes on the USENIX Security program. One claim, one result from the accepted paper, one limit.

## The talk

Confirm the minutes on the current program before you open a slide tool. Do not borrow a slot length from another conference.

1. The claim, in the words of the camera-ready abstract.
2. The one reason the result is not obvious.
3. The one theorem, table, or attack from the paper.
4. The limit: the assumption, the benchmark, or the adversary you did not handle.

A result that lived only in a review appendix does not go on a slide unless camera-ready put it in the paper.

## Risks

| Finding | Result | Fix |
|---|---|---|
| Slides written before you know the minutes | The talk does not fit the slot | Check the program |
| A theorem or a number that is not in the camera-ready PDF | You are presenting a different paper | Delete the slide |
| The appendix presented as if every reviewer read it | The talk depends on material the paper does not contain | Use only the main result |

## Output

```text
[USENIX Security oral] <number or unknown>
[Claim slide] yes/no
[Result on the slide] <the one from the paper>
[Slides that are not in the paper] none
```

## Reverify each cycle

- The assigned minutes and whether questions are inside them.
- Slide template or aspect ratio, if the conference names one.
