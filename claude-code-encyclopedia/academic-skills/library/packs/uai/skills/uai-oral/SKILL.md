---
name: uai-oral
description: Use when preparing a UAI spotlight or longer presentation. Draws uncertainty before formulas and says which assumption would break the result. Does not design the poster.
---

# UAI oral

Use this when your slot is known. In 2026 all accepted papers were presented in poster sessions and spotlight presentations, physically or remotely, and selected papers had longer presentations. The presentation instructions linked from the site did not load (404) on 29 November 2026, so no length is stored.

Call: https://auai.org/uai2026/call_for_papers

## A spotlight

One idea, three slides:

1. **What is uncertain**, as a picture: a fan of futures, two graphs, an interval. With the decision that depends on it.
2. **The result** in words, with its one price: "Coverage holds for each patient group, if the groups were chosen before seeing the data."
3. **Where the poster is**, and the question to bring.

No outline, no notation, no thanks slide. Write the sentence you want people to repeat at lunch, and say it twice.

## A longer talk

| Share | Content |
|---|---|
| 15% | A story in which ignoring this uncertainty led to a wrong decision |
| 10% | The quantity, drawn |
| 10% | What people do, and the hidden assumption |
| 20% | Your idea, on the smallest example: two variables, one coin, three arms |
| 15% | The theorem, read aloud with each assumption as a traffic light: green (usually holds), amber, red (you must check) |
| 10% | The line of the proof where the weight is |
| 15% | The dial: what happens as the red one fails |
| 5% | What to do tomorrow |

The traffic lights are the slide people photograph.

## Show uncertainty properly

Intervals, not bars with hats. Say what they are intervals **of**. Hypothetical outcome plots or a few sample curves beat a shaded band in a talk. For graphs: at most six nodes, and the edge that matters thick. Colour with shape.

## Proofs

Never line by line. Say which inequality, where the assumption enters, and what the tight example looks like. Offer the rest at the poster.

## Remote

Some presentations may be remote. Record a backup, with subtitles. Have somebody in the room at the poster if that is possible.

## Questions

"What if A3 fails?" "Marginal or conditional?" "How would I know it is identified?" "Prior sensitivity?" "Scaling?" "Does it help the decision, or only the score?" "Isn't it X (1987)?" One slide for the first, one for the last.

## Output

```text
[UAI talk] spotlight / longer, minutes <n from instructions>
[Picture] uncertain quantity <x>, decision <x>
[Sentence repeated] <x>
[Smallest example] <x> · [Traffic lights] green <n>, amber <n>, red <n>
[Dial slide] yes · [Interval meaning] said
[Backup] recorded, subtitles · [Presenter] <name>, in person/remote
```

## Reverify each cycle

- Formats, lengths, and remote rules on the new site.
