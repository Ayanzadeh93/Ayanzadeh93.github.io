---
name: eurosys-writing-style
description: Use when writing or tightening EuroSys prose so that a systems reader from another area can follow problem, insight, design, and limits. Places AI disclosure. Does not cut to length.
---

# EuroSys writing style

Use this for paragraphs, after the claims are fixed.

Call: https://2027.eurosys.org/cfp.html

## Write for the second reviewer

The committee covers sixteen areas. The first reviewer works on your problem. The second builds kernels and your paper is about query engines. Everything up to the end of the design overview is for the second.

## Page 1 as an argument

| Paragraph | Job | Test |
|---|---|---|
| 1 | A situation somebody runs, with sizes | Contains a number with a unit |
| 2 | What goes wrong and by what mechanism | A reader could reproduce the symptom |
| 3 | Why the obvious repair fails | Names the repair an expert would try |
| 4 | Insight: the assumption dropped | One sentence, no system name in it |
| 5 | What was built on it | Three parts at most |
| 6 | Results, with the worst one | Contains a case where it does not help |

Paragraph 3 is missing in most drafts, and its absence is why a reviewer writes "why not just".

## Say the mechanism before the box

Architecture figures name components: Manager, Agent, Coordinator. A reader learns nothing from them. Follow one request instead: "A write arrives at the core that owns the key. It is appended to the core's log without a lock, since ... After 40 µs or 64 entries it is ..." Then show the figure.

## Claims carry their conditions

| Draft | Better |
|---|---|
| up to 12x faster | 1.4x in the median of nine workloads, 12x in the one that fits in cache |
| negligible overhead | 2.1% of throughput at 80% load, below noise at 40% |
| scales linearly | within 8% of linear to 48 cores, then limited by the shared log |
| crash safe | survives loss of any one node between any two steps, tested at 61 points |

Correctness is a named criterion. For each safety claim state the failure model in the same paragraph.

## Limits inside the design

The call asks for benefits and limitations. Put each limitation where it arises: after the mechanism that causes it, with its size. A limitations paragraph on page 12 reads as a concession. One beside its cause reads as understanding.

## Experience papers

Order: context in numbers, what was expected, what happened, evidence for the cause, what was changed, what others should take from it. Keep the thing that surprised you in the title of its section: "Retries caused more load than users". Avoid the product tour.

## AI tools

The call emphasizes ACM's authorship policy and adds that any use of AI tools "must be fully disclosed in the submission". Write the disclosure during drafting, from a log: tool, part of the paper, what a human checked. The call gives no place for it. A short note before the references works, and must not identify you.

## Grayscale

Figures must be readable printed in grayscale and without magnification. Use markers and line styles, and name curves next to them. Text in figures and captions obeys the 10-point rule as well.

## Output

```text
[EuroSys prose] section <x>
[Why not just ___] answered in paragraph <n>
[Insight sentence] <no system name>
[Request followed] <yes: which>
[Claims with conditions] <n of n> · [Limits placed at cause] <n>
[AI disclosure] <tools, parts, checked by> / none used
[Grayscale] <figures checked>
```

## Reverify each cycle

- The AI sentence and where disclosure goes.
