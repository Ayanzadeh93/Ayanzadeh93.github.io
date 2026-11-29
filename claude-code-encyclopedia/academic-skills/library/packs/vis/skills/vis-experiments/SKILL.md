---
name: vis-experiments
description: Use when choosing IEEE VIS evidence for one encoding claim. Covers the task, who tried it, and the picture that shows the encoding. Does not treat a model score as a visualization result.
---

# IEEE VIS experiments

Use this to decide the evidence. Consent and pay belong to `skills/shared/study-ethics/`. Extra images belong to `vis-supplementary`.

## The evidence the claim needs

1. The task, specific enough that another lab could pose it.
2. Who tried the encoding. If nobody did, the paper says the evidence is a case study, a usage scenario, or an argument, and it does not say "users preferred."
3. The picture of the encoding. A pipeline diagram is not that picture.
4. One alternative encoding or representation the reader can compare.
5. What the encoding fails to show.

A quantitative study needs a count you actually ran. A qualitative study needs notes you actually have. Do not invent quotes.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| "Users" and there were no sessions | The claim is false | Relabel the evidence |
| No picture of the encoding in the first half of the paper | Reviewers cannot see the contribution | Move the figure |
| A model metric used as the only result | That is not a visualization finding | Add the task evidence or change venues |
| Quotes that are not in the notes | Fabricated evidence | Delete them |
| No failure of the encoding | The paper reads as a demo | Include the case you already saw |

## Output

```text
[VIS evidence] sufficient / missing
[Task] <one line>
[Who] <participants and count, or nobody>
[Encoding figure] <id or missing>
[Alternative] <name or missing>
```

## Reverify each cycle

- What the full-paper call expects in an evaluation section.
- https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines
