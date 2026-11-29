---
name: vis-related-work
description: Use when writing IEEE VIS related work. Covers VIS, EuroVis, and CHI visualization papers, and keeps self-citations readable under whichever blind mode you chose. Does not survey all of computer graphics.
---

# IEEE VIS related work

Use this for the literature section. A reading list can start in `skills/shared/literature/`.

## What to retrieve

Keep a paper only if you can finish "their encoding does not support this task." Search in this order:

1. IEEE VIS, about the last five years, on the same task.
2. EuroVis and CHI papers whose contribution is a visualization, not a general interface.
3. The technique this encoding extends, including the authors' own.
4. One foundational encoding paper. Not a history of the field.

A graphics or machine-learning paper counts only when the encoding depends on it.

## Blind mode

VIS 2026 allows double-blind and single-blind. Double-blind is recommended. If you chose double-blind, cite your own papers in the third person and do not write "our VIS 2024 system." Leave the bibliography entries intact unless the guidelines say otherwise. If you chose single-blind, do not strip names the template expects. Pick one mode and use it in the PDF, the supplement, and the form.

Guidelines: https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines

## Failure table

| Finding | Result | Fix |
|---|---|---|
| No VIS or EuroVis paper on the same task | The section is the wrong field | Search those venues |
| "Our previous system" in a double-blind PDF | Identity leak | Third person |
| Names stripped in a single-blind PDF | The paper looks unfinished | Restore them, or switch mode |
| "We are the first encoding" with no query | Unsupported | Name the search or delete "first" |

## Output

```text
[VIS related work] ready / gaps
[Blind mode] double / single / not chosen
[Closest encoding] <citation> — does not: <one clause>
[Unverified] <list or none>
```

## Reverify each cycle

- Whether both blind modes are still allowed.
- The self-citation rule for the mode you chose.
- https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines
