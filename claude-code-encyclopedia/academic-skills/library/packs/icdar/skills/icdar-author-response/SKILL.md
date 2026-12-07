---
name: icdar-author-response
description: Use when writing the optional ICDAR 2027 author response due 27 April: correct factual errors and answer requested information without adding new contributions. Does not invent results.
---

# ICDAR author response

## The official scope

The response is optional. It gives authors a chance to correct factual errors in a review or to supply additional information that reviewers requested. It is not for adding new contributions, whether theorems, algorithms or experiments, and not for arguing with reviewers' opinions.

Source: https://icdar2027.org/paper-submission-instruction

Reviews arrive 20 April and the response is due 27 April, 23:59 AoE under the call's general statement. No length limit is given on the pages read; check CMT.

## Sort every comment

| Comment | Allowed move |
|---|---|
| "They did not compare on dataset Y", and you did | Point to the table. Factual correction |
| "The normalisation is unclear" | State it. Requested information |
| "How long does inference take?", already measured | Give the figure. Requested information |
| "Please add method Z" | Do not run and report a new experiment; say what the paper already shows about it |
| "I find the novelty limited" | Opinion. Restate nothing, or correct a factual premise in it |

The line between information and a new experiment can be thin. A number you already had in a log is information; a model trained that week is a new experiment. When unsure, leave it out.

## Should you respond at all?

Respond if a review contains an error of fact that affects the judgment, or a direct question. If every point is opinion, a very short note or silence is acceptable.

## Shape

```text
R1.2 states that evaluation uses ground-truth line boxes. It does not: Sect. 4.1
describes page-level input; line boxes are used only for the ablation in Table 4.

R2.1 asks for the character set. 112 characters after NFC normalisation;
punctuation is counted; case is preserved.

R3.4 asks about runtime. 0.8 s per page on one GPU (illustration), measured
for Table 2 and omitted for space.
```

Lead with the item most likely to change a decision.

## Tone and anonymity

Neutral, brief, grateful once. Cite section and table numbers. Never reveal identity: no "as in our released library", no links with your name.

## Promises

You may say the final version will clarify or include information. Camera-ready changes must address reviewer feedback; substantial modifications are not permitted otherwise. Keep promises within 17 pages.

## Two bad responses

- Three paragraphs explaining why the reviewer does not understand the field.
- A new results table on a dataset not in the paper. This is outside the stated scope and may be ignored or count against you.

## Process

Day one: each co-author reads alone. Day two: merge a list of factual errors. Day four: draft. Day six: someone checks each sentence against "correction or requested information". Submit.

## Output

```text
[Respond] yes / no, reason
[Errors corrected] <ids>
[Information supplied] <ids>
[Left unanswered, opinion] <ids>
[New content check] none
```

## Reverify each cycle

- Scope wording, dates, any length limit.
