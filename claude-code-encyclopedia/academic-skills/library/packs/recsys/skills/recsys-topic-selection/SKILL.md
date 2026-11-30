---
name: recsys-topic-selection
description: Use when choosing a RecSys track for recommendation work: long, short, past-present-future, reproducibility, resource, industry, or notes. Tests the claim against its evaluation. Does not format.
---

# RecSys topic selection

Use this first. RecSys has many doors, and the same project can be right at one and desk-rejected at another.

Last call published: https://recsys.acm.org/recsys26/call/ · Next edition: https://recsys.acm.org/recsys27/ (Honolulu, 23 to 27 August 2027, no call yet on 29 November 2026)

## The sentence that decides

The 2026 call says evaluations must align with the claims. So write the claim as a change for someone, then see what could show it.

| Claim is about | Only these show it |
|---|---|
| Predicting logged behaviour | Offline evaluation, time-aware |
| People's experience | Controlled study |
| Business or platform effect | A/B test |
| Long-term or system effect | Simulation, with its assumptions, or a long experiment |
| Other people's result | Reproduction |

"Users discover more diverse items and are happier" backed by intra-list distance is a mismatch, and reviewers here are trained on it. Shrink the sentence or run the study.

## Doors, 2026

| Track | Pages (refs extra) | Names | Note |
|---|---|---|---|
| Long | 8 | Hidden | 20 to 24% accepted in the past three years, by the call |
| Short | 4 | Hidden | Focused and self-contained, with experiments |
| Past, present, and future | 4 | Hidden | For the twentieth edition. May not return |
| Reproducibility and replicability | 8, at most 2 of refs | Hidden | New knowledge, not by original authors |
| Resource | 4 | Shown | Resource already public |
| Industry | 4 to 8 | Shown | Single-blind, no sales pitches |
| Research and practice notes | 2, plus 1 for references and other content | Hidden | Poster only |
| Demo | 2, plus up to 1 | See its call | |

Methodology and reflection papers, once in the reproducibility track, go to the main track.

## Is recommendation the subject?

Cross out "recommendation". If the paper becomes a sequence model, a graph network, or a language model with a dataset, the subject is elsewhere. Good signs: feedback that depends on what was shown, items that compete for exposure, people who change, providers with interests, a feed someone must live with.

Out of scope, incomplete, or unsupported papers may be rejected without full review.

## Elsewhere

SIGIR and WSDM for ranking. UMAP for user models. KDD for mining at scale. CHI and IUI for interfaces. FAccT for harm. The Web Conference for platforms.

## Output

```text
[RecSys track] <one>, names hidden/shown
[Claim] <who changes, how> · [Evidence kind] <offline/study/A-B/simulation/reproduction>
[Aligned] yes/no, smaller claim: <text>
[Subject without the word] <what remains>
[Original author of what is reproduced?] yes -> not this track
[Edition] 2027 dates known: yes/no
```

## Reverify each cycle

- Which tracks exist, and their lengths and blinding.
