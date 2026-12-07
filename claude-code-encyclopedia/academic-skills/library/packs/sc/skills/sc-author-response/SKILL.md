---
name: sc-author-response
description: Use when writing the SC rebuttal in the 31 May to 3 June 2027 window: anonymous, evidence first, with new measurements only where they are complete. Does not edit the paper.
---

# SC author response

The dates page lists a review and rebuttal period from 31 May to 3 June 2027. The pages read on 2026-12-07 do not state a length limit, a format, or how many of those days are for authors. Read the instructions in the submission system as soon as reviews appear, and assume the working window is short.

## Anonymity continues

Do not identify yourselves in the response. As at submission, a separate part of the form lets you give identity-revealing information that is visible by default only to non-conflicted chairs or their designees. Use it for things like: the anonymous citation is our report; the machine access that explains a missing run.

## Day plan

```text
hour 0-3   all authors read; one person bins comments
hour 3-6   decide which runs are possible; submit them now
day 2      draft answers from existing data
day 3      insert finished results, delete answers that depend on unfinished jobs
day 3      second author checks every number against logs
```

## Answer shape

One heading per concern, not per reviewer, with reviewer labels so each can find theirs:

```text
C1 Baseline tuning (R1, R3)
We ran the baseline with <options>, listed in Sec. 5.1. We have now also swept <knob>
over <values>; its best result is <number>, against our <number> on the same <nodes>.
C2 Scale beyond 128 nodes (R2)
We cannot add this run. The cost that grows is <term>; Fig. 8 measures it up to 128 nodes
and it is <x> percent there. We will state this limit in the conclusion.
```

## Rules of evidence

- A new number comes with nodes, input, repetitions and the same method as the paper. If you cannot give those, do not give the number.
- Quote your own text by section and figure.
- When the reviewer is right, say so and give the exact new sentence.
- Do not promise a study you will not finish before 30 August.

## Hard cases

| Reviewer says | Weak reply | Better reply |
|---|---|---|
| "Only tested on one GPU generation" | "The method is general" | State which hardware property it relies on and what would change on others |
| "Why not compare with library Y?" | "Y is different" | Run it, or show the feature Y lacks with the input that triggers it |
| "Speedup is small" | "It matters at scale" | Give node-hours saved for the stated production use, with arithmetic |
| "Reproducibility is unclear" | "See repository" | Point to the AD field and the script, without an identifying link |

## Output

```text
[Concerns] <n>, answered with data <n>, conceded <n>
[New runs] finished <n>, dropped <n>
[Chair-only note] yes/no
[Checked against logs] <name>
```

## Reverify each cycle

- Window, limits, visibility of the chair-only field.
