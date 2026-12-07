---
name: umap-author-response
description: Use when writing the UMAP rebuttal in the March window: correcting factual errors, clarifying misunderstandings and answering study and modeling concerns without adding unsupported results. Does not decide what is true.
---

# UMAP author response

## The window and its stated purpose

2 to 8 March 2027. The call describes the stage as a chance to respond to reviews and clarify factual errors or misunderstandings before final decisions. The pages read on 2026-12-07 give no length limit, no format and no statement about new results or revised files. Read the EasyChair instructions when the window opens.

Because the stated aim is clarification, lead with corrections and explanations. Offer a small additional analysis only if it answers a direct question, and say that it is additional.

## First hour

Copy each reviewer's points into a table.

| # | Reviewer | Point | Kind | Weight |
|---|---|---|---|---|
| 1 | R1 | "no ethics approval" | factual: stated in section 4 | high |
| 2 | R2 | "no non-adaptive baseline" | gap | high |
| 3 | R2 | "why 12 participants?" | design | medium |
| 4 | R3 | figure unreadable | presentation | low |

Entries are invented.

## Answer patterns for this field

**Sample size.** Give the reason it was chosen, the effect it could detect and what you therefore do not claim.

**Offline only.** Agree on the boundary of the claim and restate it more narrowly. Do not argue that accuracy implies satisfaction.

**Novelty against recommender work.** Name the difference in what is modeled about the person, not only the loss function.

**Privacy or harm.** Describe the actual safeguard in your system and its limit.

**LLM component.** State version, what it decides and how its errors were checked.

## Draft shape

```text
Thank you. We address the two decision-relevant points first.

1. Approval (R1): the study was approved; Section 4.1, second paragraph,
   states the form of approval. We will repeat it in the abstract of the study.
2. Baseline (R2, R3): the "static" condition in Table 2 is non-adaptive.
   We named it poorly and will rename it and describe it.
Then: sample size (R2), figure 3 (R3).
```

## Keep anonymity

No institution names, lab system names or repository links that identify you. Do not mention a public preprint.

## Promises

Promise only what fits in the page limit, which counts appendices. A list of eight additions to an already full 8-page paper is not credible; say what you would cut.

## Tone

State facts, point to lines, and concede cleanly. One sentence of thanks is enough for the whole reply.

## If the likely outcome is no

Use the week to outline the LBR version, since its deadline is 22 March and it requires revision responding to comments.

## Output

```text
[Rebuttal] factual errors corrected <n>, concerns answered <n/n>
[New analysis] <labelled, or none>
[Promised edits] <list> fit within pages yes / no
[Anonymity] kept
```

## Reverify each cycle

- Window dates and limits shown in EasyChair.
