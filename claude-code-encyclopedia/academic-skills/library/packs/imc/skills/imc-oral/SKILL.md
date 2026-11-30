---
name: imc-oral
description: Use when preparing an IMC talk: what people believed, how we looked, what we cannot see, the finding, and what to do. Includes questions about vantage and ethics. Does not assume a slot length.
---

# IMC oral

Use this from September 2027 for 25 to 29 October.

Call: https://conferences.sigcomm.org/imc/2027/cfp/

## Unknown

The call gives neither place details on the pages read, nor the length of a talk. Prepare twelve minutes and a five-minute version. Short papers may have shorter slots. Replicability papers may be presented in the main track, as a poster, or both.

## A measurement talk is a detective story told honestly

| Part | Minutes | Content |
|---|---|---|
| Belief | 1 | What operators or users assume, with its source |
| Anomaly | 1 | One packet, one log line, one complaint that did not fit |
| How we looked | 3 | Vantage, rate, window, on a map with gaps drawn |
| What we cannot see | 1 | Before the result |
| The finding | 3 | One plot, with denominator spoken |
| Could it be something else? | 2 | Rival, and the observation that excludes it |
| So | 1 | What to do on Monday, for whom |

Most talks put "limitations" on the last slide and lose four questions to it. Put it before the finding. The questions will then be about the finding.

## One plot

Choose the figure in which the thing can be seen without statistics. Build it: empty axes, spoken axes, belief drawn as a line, then data. Pause. If the audience does not react, the plot is wrong.

## Show a packet

Once. A message exchange at readable size, with the surprising field marked. This audience enjoys it and it makes the rest concrete.

## Names

Do not shame operators from the stage. If one is named in the paper, tell them before. Show repaired cases and thank.

## Questions to prepare

1. Is that your vantage point? (Residential comparison.)
2. What did your probes cost others? (Rate, complaints.)
3. Was it approved? (By whom, what was decided.)
4. Have you told them? (Dates and state of disclosure.)
5. Is it still so today? (Latest subset.)
6. Can I have the data? (Level, link, how long.)
7. Which weighting? (Other one, result.)
8. Why not ask the operators? (Who answered.)

Have a slide for 1, 5, 6. Say the rest.

## Accessible

Patterns as well as colour, no red against green, labels on lines, text of 24 points. Speak the numbers on the plot.

## Output

```text
[IMC talk] length <from program>, versions 12 / 5
[Anomaly] <x> · [Cannot see] before finding
[Plot] <x>, built in <n> steps
[Rival excluded] <x>
[Monday] <who does what>
[Questions] slides for <1, 5, 6> · [Named operators told] <date / none>
[Today] subset repeated on <date>
```

## Reverify each cycle

- Program, slot lengths, place.
