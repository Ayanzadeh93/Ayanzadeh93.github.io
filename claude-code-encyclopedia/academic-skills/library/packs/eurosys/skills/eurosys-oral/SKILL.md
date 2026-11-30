---
name: eurosys-oral
description: Use when preparing the EuroSys talk for an audience from many systems areas in Rabat. Builds problem, insight, mechanism, and limits. Does not set time limits the call does not give.
---

# EuroSys oral

Use this about four weeks before.

Call: https://2027.eurosys.org/cfp.html

## Known and unknown

The conference is in Rabat, Morocco, in April 2027, and accepted papers of both cycles are presented there. Read on 30 November 2026, the call gave no length for talks or slide format. Build in blocks and keep a short version ready:

| Block | Share | Content |
|---|---|---|
| Situation | 15% | What somebody runs and what goes wrong, with a number |
| Obvious repair | 10% | Why it fails |
| Insight | 15% | The assumption, without the system's name |
| One request | 25% | Animated step by step, through the mechanism |
| Evidence | 25% | Three plots: cause, effect, limit |
| When not | 5% | The case where people should use something else |
| Close | 5% | Insight again, link |

## One request, slowly

The most useful minutes are those in which a request moves through the system and something that used to happen does not happen. Build it from at most six steps. At each the audience should be able to say what happens next. If they cannot, a step is missing.

## Three plots

Cause: the counter that shows the mechanism works. Effect: the end-to-end result against a tuned baseline. Limit: the sweep in which the advantage ends. Read axes aloud: "Horizontal is load, vertical is the 99th percentile, lower is better". Remove series that the sentence does not use.

## Room

People from storage, kernels, machine learning, verification. Say terms of your area once in full. Do not assume Paxos, do not explain caches. A single slide with the table by assumption helps those who know rivals.

## Design

Slides in words of 24 points or larger, colour not the only carrier, source of each number in a corner. Numbers the same as in the final paper: if the artifact run changed a value, the paper's value is shown.

## Questions

Prepare one backup slide for each of these:

1. What happens if <component> fails in the middle?
2. How much is the idea and how much is careful engineering?
3. Did you compare with a newer release of ___?
4. What does it cost those who do not use it?
5. Does it still matter on next year's hardware?
6. Can I run it? (Archive link and time to the first result.)

Answer with a number, a place in the paper, or "we do not know, and here is what would tell us".

## Rehearse

Once for someone outside the project, who then explains the insight back. If their version names your component instead of the assumption, the slide about insight is wrong. Once timed, once without slides.

Travel: check visa needs early. The site has a page on visas and one on reaching Rabat.

## Output

```text
[EuroSys talk] length <from program> · blocks <n>
[Request animation] steps <n>, audience predicts the next
[Plots] cause / effect / limit, axes spoken
[When not] <case>
[Backups] <n of 6> · [Explained back by] <who, correct?>
[Visa, travel] <status>
```

## Reverify each cycle

- Program, length, equipment, visa page.
