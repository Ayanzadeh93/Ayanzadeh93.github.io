---
name: ics-writing-style
description: Use when writing ICS prose that explains a performance result instead of announcing it. Covers model-first structure, machine description, and anonymous system names. Does not check layout.
---

# ICS writing style

Use this on sentences and figures.

Call: https://dipsa-qub.github.io/ICS2026-webpage/for-authors/information.html

## Explain, then measure

A performance paper convinces when the reader could have predicted the result before seeing it. So put a small model first: operations, bytes, lines, messages. Predict. Then measure, and put both in one plot. Where they differ, say why. A paper that shows only bars asks to be believed.

Structure that works in eleven pages:

1. The bottleneck, with a profile (1 page with the introduction).
2. Why existing code hits it: a model of five lines.
3. The change, and what the model says it buys.
4. How it is built.
5. Measured against the model: kernel, then application.
6. Where the model fails, and where the method loses.
7. Relation to others.

## Machine as a character

Name the processor, cores and clusters, cache sizes, bandwidth measured by a stream-like test, memory kind, interconnect, compiler. One table. Refer to it by short labels. A reader on another machine should be able to redo your prediction. Do not identify your center by a nickname.

## Language of speed

| Draft | Problem | Better |
|---|---|---|
| "achieves 12x" | Over what | "12x over the vendor library at the same precision, 48 cores" |
| "scales well" | To where | "82% efficiency at 128 nodes, then network-bound" |
| "optimal" | Proved? | "within 7% of the bandwidth bound" |
| "low overhead" | Of what | "0.4% of run time, 1 GB per node" |
| "portable" | To which | "same source on two vendors, tuned parameters in Table 2" |
| "energy-efficient" | Which meter | "joules per solve at the node, including memory" |
| "novel" | Says nothing | The mechanism |

Speedup over one's own unoptimized code is not a result.

## Names

The rules forbid revealing identity through, among other things, acronyms of systems already released to the public. Choose a new name for the submission, in text, figures, code listings, and file names. The old name may be cited as someone else's work if you build on it.

## AI

The author page says to follow ACM's guidelines on use and disclosure of generated content. ACM changed its policy in May 2026, after this call. Read the policy in force. Generated kernels and generated analysis are part of the research, so describe them in the method whatever the rule on writing says.

## Output

```text
[ICS prose] <section>
[Model before measurement] yes/no, plotted together: yes/no
[Machine table] measured bandwidth included
[Speed sentences fixed] <draft -> final>
[Released acronyms] none / replaced by <name>
[Y, the next bottleneck] stated in section <n>
[AI in method] <text> / none
```

## Reverify each cycle

- The AI guideline and the rule on acronyms.
