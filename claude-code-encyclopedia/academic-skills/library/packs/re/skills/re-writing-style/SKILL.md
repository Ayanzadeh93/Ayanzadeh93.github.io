---
name: re-writing-style
description: Use when writing RE paper prose: the 200 word structured abstract, a running requirement example, defined terms, and text a general requirements audience can follow. Does not check format.
---

# RE writing style

## The reader

Both sets of review criteria ask whether the content can be understood by the general RE public, and whether highly technical material is also summarised intuitively. The committee mixes formal modellers, empiricists, NLP researchers and people from industry. Write for the one who is not in your subfield.

## Abstract in five moves

The call names the five parts. A skeleton, with invented numbers as illustration:

```text
Context:    Safety analysts trace hazards to software requirements by hand.
Objective:  We aim to propose trace links that analysts can verify quickly.
Method:     We combine retrieval with a verification prompt and evaluate on
            two industrial projects with 6 analysts.
Results:    Analysts confirmed 78% of proposed links and found 11 missing ones.
Conclusion: Suggestion plus verification is useful for review; it does not
            replace the analyst's search.
```

Count the words. Two hundred is a hard "should not exceed" in the call.

## One requirement, all the way through

Choose a real or realistic requirement and carry it from the introduction to the discussion. Show what is wrong with it, or what happens to it, under current practice and under your approach.

> The system shall alert the operator promptly when pressure is abnormal.

This single line holds a vague adverb, an undefined state and an unnamed actor on the far side. It can motivate ambiguity detection, quantification, or negotiation, depending on your paper.

## Terms

RE vocabulary is contested. Define on first use, and keep to one word per concept: do not alternate between feature, need, goal and requirement for variety. If you use a standard glossary or framework, say which.

## Separate the three voices

In qualitative work the reader must always know whether a sentence is what a participant said, what you observed, or what you interpret.

- "P7: we only write it down after the customer complains." (quote, labelled)
- "Four of nine teams kept no written acceptance criteria." (observation)
- "We read this as documentation serving dispute rather than design." (interpretation)

## Claims with their conditions

| Too strong | Defensible |
|---|---|
| Our tool removes ambiguity | It flags four ambiguity patterns; others pass unnoticed |
| Practitioners prefer visual models | The 14 participants in this domain preferred the diagram for the review task |
| LLMs can elicit requirements | The model produced candidate questions that analysts judged useful in this setting |

## Output

```text
[Abstract] <n>/200 words, five parts: yes / missing <>
[Running example] <the requirement> used in sections <>
[Term drift] <word pairs to unify>
[Overclaims] <sentence -> bounded version>
```

## Reverify each cycle

- Abstract limit and formatting list.
