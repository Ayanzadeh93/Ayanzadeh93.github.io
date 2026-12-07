---
name: msr-review-process
description: Use when predicting or reading MSR reviews: Junior PC involvement, criteria per track, early rejection, response and outcomes including registered report decisions. Does not estimate acceptance rates.
---

# MSR review process

## Technical track

- Double-anonymous.
- Each paper expects three reviews. The Junior PC page says two regular members and one junior member per paper.
- Junior reviewers take part fully, including responses and discussion; decisions are by consensus among all reviewers.
- An early rejection notification precedes the response period.
- Authors see reviews and respond before decisions.

Junior PC page: https://2027.msrconf.org/track/msr-2027-junior-pc

## What that means for you

A junior reviewer is likely to be close to current methods and to read the package. Do not rely on a reviewer skimming the script. Equally, write definitions for readers who have not served on many committees: say what a measure means before using its abbreviation.

## Criteria with a self-test

| Criterion | Ask yourself |
|---|---|
| Soundness | Would the finding survive a different threshold or sample? |
| Relevance | Who changes a decision after reading? |
| Novelty | What is the sentence nobody could write before? |
| Presentation | Are figures legible at column width? |
| Replicability | Could a stranger redo Table 3 from what is given? |

Short papers are expected to have narrower evaluations.

## Other tracks

| Track | Review model | Reviewers weigh |
|---|---|---|
| Data and tool | single-anonymous | value, reusability, presentation, relation to work, availability |
| Challenge | double-anonymous | not itemised on the page; it asks for problem, dataset version, approach, results, implications |
| Registered reports | single-anonymous, four reviewers at Stage 1, three at Stage 2 | relevance, importance, rationale, soundness and feasibility, detail enough to replicate |
| Industry | relevance and clarity with industrial context | one page |

## Registered report outcomes

- **In-principle acceptance:** run the study; publication is likely if the protocol is followed or deviations justified.
- **Continuity acceptance:** used sparingly; you may present, but the completed study goes to EMSE as a new regular submission.
- **Rejection:** with comments to improve the design.

## Likely objections to mining papers, in my experience

- Sampled by popularity, generalised to all projects.
- Heuristic labels never validated.
- Random split for a forecasting task.
- Significance without magnitude.
- No simple baseline.
- Nothing a practitioner could do with it.

Have a colleague play a reviewer who tries each one against your draft and writes the sentence they would put in the review.

## Special issue

Selected best papers are invited to an Empirical Software Engineering special issue.

## Output

```text
[Track and model] <x>
[Weakest criterion] <x>, because <fact in draft>
[Objections open] <list>
```

## Reverify each cycle

- Reviewer composition, response stage, outcome types.
