---
name: oopsla-oral
description: Use when cutting an accepted OOPSLA paper into its SPLASH talk. Confirms the slot, plans around one program, and covers the in-person rule. Does not design a poster.
---

# OOPSLA oral

Use this when the session is known.

Program and call: https://2027.splashcon.org/track/splashoopsla2027

The 2027 call invites accepted papers from either round to present in person at SPLASH. Remote presentation is not possible. SPLASH 2027 is listed for 10 to 15 October 2027 in Prague. The 2026 program gave 18 minutes per paper. Treat 18 as a planning guess until the 2027 schedule says otherwise, and ask the chair whether questions are inside it.

## Cut to one program

The audience came from types, compilers, testing, and verification. They share programs, not notation.

1. Minutes 0 to 3: the program that goes wrong. Run it or show its output.
2. To minute 6: why the obvious fixes fail. This is your related work.
3. To minute 11: the idea on the same program, one change at a time. One rule at most, read aloud.
4. To minute 14: the strongest evidence, one figure, with its axes said in words.
5. To minute 15: what it does not do.
6. Last: what to take home, and where the artifact is. Show badges only if awarded.

Cut the grammar slide, the outline, and the full rule set. Keep them after the last slide for questions.

## Code on a screen

At most twelve lines, at least 24 points, with the line under discussion marked by more than colour. Type nothing live. A recorded run is safer than a live one, and a static result must still make the point if neither plays.

## Round 1 papers

Round 1 papers can be published in April and presented in October. Check for work that appeared in between, and for changes in your tool. Say so if a number has moved.

## Failures

| Finding | Result | Fix |
|---|---|---|
| Nobody can travel | Remote talks are not possible | Tell the chairs at once, and ask about a co-author |
| Notation before minute 6 | Half the room is gone | Program first |
| A results table copied from the paper | Nobody reads it | One figure, one sentence |
| A result that is not in the paper | Unreviewed claim | Label it, or cut it |

## Output

```text
[OOPSLA talk] slot <minutes, source> · questions inside: yes/no/unknown
[Running program] <lines>
[Beats] <minute: point>
[Evidence shown] <one figure>
[Cut to backup] <list>
[Presenter in person] <name>
```

## Reverify each cycle

- The slot length, the session, and the in-person rule.
- The conference dates and place.
