---
name: iccad-writing-style
description: Use when drafting ICCAD prose in eight pages: problem formulation, flow figure, algorithm statement, QoR claims with trade-offs, and third-person self-reference. Does not check page format.
---

# ICCAD writing style

## State the problem as a problem

EDA reviewers look for a formulation. Early on, give inputs, outputs, constraints and objective:

```text
Given   : netlist G, cell library L, die area A, timing constraint T
Find    : legal cell locations
Subject : no overlap, density <= d
Minimise: routed wirelength, with WNS >= 0
```

This is an invented placement example. If your objective is a weighted sum, say how weights were set. If the problem is hard, say what is known and what your method gives up.

## One flow figure

Show the conventional flow and mark where yours plugs in, with the files passed between steps. It answers "can I use this" before the question is asked.

## Quality of results is several numbers

Wirelength, timing slack, power, area, DRC violations and runtime move against each other. "12 percent better wirelength" with slack missing invites the assumption that it got worse. Write: "Across the suite, routed wirelength falls 4 percent and total negative slack is unchanged within 1 percent, at 1.6 times the placer runtime" (numbers illustrative).

## Eight pages, to be cut to six

Only six pages of an accepted paper are published free, and the camera-ready may not remove figures, results or text outside what reviewers demand. So decide now which of these you want:

| Plan | Consequence |
|---|---|
| Write 8, pay for 2 | Budget the page charges |
| Write 6 or 7 | Cheaper, but reviewers compare you with 8-page papers |

Do not write 8 pages while planning to trim to 6 after acceptance. The 2026 rules do not permit that trim.

## Anonymity in prose

Cite your own work in the third person. No affiliations in text, abstract or PDF metadata. Watch for giveaways peculiar to hardware work: an in-house tool name, a named test chip, a foundry shuttle only your group used, a lab logo in a die photo.

## Terms

Define abbreviations once even when common, because the committee spans device physics to compilers. Say "post-route" or "post-synthesis" every time a number could be either.

## Sentences to repair

"Our framework achieves superior PPA." Which of power, performance, area, on what node, against which tool setting, at which stage? Replace the sentence with the table row it came from.

## Output

```text
[Formulation] inputs / outputs / constraints / objective present: yes/no
[Stage labels] every QoR number marked: yes/no
[Length plan] <pages>, extra page budget <yes/no>
[Identity words] <tool or chip names to mask>
```

## Reverify each cycle

- Page limits, free pages, anonymity and camera-ready change rules.
