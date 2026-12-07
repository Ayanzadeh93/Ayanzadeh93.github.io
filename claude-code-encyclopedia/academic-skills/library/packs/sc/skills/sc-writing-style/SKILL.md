---
name: sc-writing-style
description: Use when drafting or tightening SC paper prose: performance claims with units and baselines, system descriptions that stay anonymous, ten dense pages, and the AI disclosure. Does not format or submit.
---

# SC writing style

## Open with the bottleneck

An SC reader wants to know, on the first page, which resource is limiting and by how much. "Communication dominates" is weak. "On 512 nodes the halo exchange takes 61 percent of each time step and grows with node count" (an illustration) tells the reader what you are attacking and how they could check it.

## A performance sentence has five parts

Metric, value, configuration, scale and comparison point. Compare:

Weak: "Our solver is up to 8x faster."

Better: "At 256 GPUs and 4 billion unknowns, time to a 1e-8 residual falls from 41 s with the tuned multigrid baseline to 17 s; at 8 GPUs the two are within 5 percent." These numbers are invented to show the shape.

## Machine names are allowed

The double-anonymous guidance says it is fine, and encouraged, to name the machine you worked on and describe it. Do not write "a leadership system" when you can give node architecture, interconnect and counts. Do not add that it is your centre, that you operate it, or that your group built part of it.

## Self-citation and unpublished work

Cite your published work in the third person and keep the citations that a reviewer needs. For unpublished work of your own, use an anonymous reference entry, then explain it to the chairs in the separate field offered at submission.

## Ten pages, two columns

A split that tends to hold, offered as advice:

| Part | Pages |
|---|---|
| Introduction with one headline figure | 1.25 |
| Background and where the cost lives | 1 |
| Design | 2.5 |
| Implementation details that affect numbers | 0.75 |
| Evaluation | 3.5 |
| Related work and conclusion | 1 |

The bibliography is outside the limit. The AD and AE appendices are too, but they are not a place for method: the reproducibility page says the methodology needed to understand the contribution must be in the body.

## Figures that survive printing

Two-column scaling plots become unreadable with eight series. Keep at most four lines per panel, label lines directly, state weak or strong scaling in the caption, and use markers as well as colour. A log-log plot needs the ideal line drawn, or readers will guess your efficiency wrong.

## AI-generated text

SC permits AI tools to help improve the text, holds authors responsible for everything, and does not accept an AI as author. Any use of AI-generated text must be disclosed in the acknowledgments, and sections that use it must cite the system. At submission that acknowledgment section must still obey anonymity, so it contains the disclosure and nothing about funders or people. A usable form:

> Acknowledgments. Parts of Sections 2 and 6 contain text generated with [system, cited] and checked by the authors.

## Output

```text
[Bottleneck sentence] <with number>
[Claims] <n> performance claims, <n> with all five parts
[Anonymity phrasing] machine described, ownership absent
[Pages] <n>/10 before bibliography
[AI text] none / disclosed with section citations
```

## Reverify each cycle

- Page limit, AI wording, anonymity guidance.
