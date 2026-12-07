---
name: ipdps-writing-style
description: Use when writing or revising IPDPS prose so the five contribution aspects in the call are visible: motivation, limits of prior work, insights, methodology and own limitations. Does not check format.
---

# IPDPS writing style

The call lists five things a high-quality submission articulates, and says the committee assesses them. Build the paper so a reviewer can point to each.

## The five, with where they go

| Aspect | Put it | Test sentence |
|---|---|---|
| Motivation | First half page | "Today <workload> spends <share> in <cost>." |
| Limits of the state of the art | End of introduction and related work | "The closest method [n] cannot <specific thing> because <reason>." |
| Key insights and contributions | A list on page one or two | "Observation: <fact> lets us <action>." Then flagship numbers |
| Methodology | Its own section before results | "We measure <metric> on <systems> as <procedure>." |
| Limitations of your approach | A titled section | "Gains vanish when <condition>." |

## Insight is not a feature list

"We design a hybrid, adaptive, topology-aware allreduce" lists adjectives. An insight is a fact about the problem: "On this fabric, intra-node copies are cheap compared with a second inter-node hop, so reducing hops beats balancing bytes for messages under a threshold." The numbers and fabric are yours to establish.

## Write the limitations section first

The call asks for all significant limitations and for conclusions that are sensitive to assumptions. Draft that section before the evaluation. It tells you which experiments are missing. Typical entries: one interconnect only; synthetic inputs; synchronous model assumed; fault-free runs; a tuning parameter chosen by hand.

## Methodology claims need precedent

The call suggests supporting methodological choices by citing earlier work that evaluated in a similar way, and justifying any new method or changed theoretical assumption. If you simulate, cite who validated that simulator and for what.

## Theory papers

State the machine model (PRAM, BSP, LogP, congested clique, external memory), the cost measure and the bound before the algorithm. A reader should not have to infer whether bandwidth is counted.

## Ten pages including figures

Nothing overflows, so decide early. One pseudocode listing, five to seven figures and two tables is a comfortable load. When over, cut background that a parallel computing audience knows, such as what MPI collectives are.

## Accessibility

The call asks authors to make their best effort for visually impaired and colour-blind readers. Use line styles and markers, not colour alone, and describe in text what each figure shows.

## AI text

Assistants may improve presentation. IEEE requires disclosure of AI-generated text in the acknowledgements, with a citation to the system in the sections that contain it. The call states that incorrect content, including inaccurate or hallucinated references, is grounds for rejection. At submission, keep the disclosure free of anything that names you.

## Output

```text
[Five aspects] motivation p<n>, prior limits p<n>, insights p<n>, method p<n>, own limits p<n>
[Machine model] <stated or not applicable>
[Colour-only figures] <n>
[AI text] none / disclosed
```

## Reverify each cycle

- The five aspects and the AI wording.
