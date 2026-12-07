---
name: aistats-oral
description: Use when preparing an AISTATS talk for a paper selected from the accepted set: statistical question first, one theorem in words, one honest plot, and likely questions. Does not assume the slot length.
---

# AISTATS oral

## Selection and format

All accepted papers are presented as posters, and a subset also gets talks. Reviewers can recommend papers for talks. Proceedings treat both the same. The 2027 pages read on 2026-12-07 do not state talk length, question time or slide format, so wait for the chairs' message.

## A talk for two tribes

The room mixes people who think in risk and coverage with people who think in benchmarks. Open with a concrete decision that goes wrong without your method, then name the quantity in both vocabularies.

| Part | Share of time (advice) | Aim |
|---|---|---|
| Problem with a picture | 20 percent | why the obvious estimator fails |
| What is assumed and what is estimated | 15 percent | the contract |
| Main result in words, then symbols | 30 percent | the thing to remember |
| Evidence | 25 percent | theory against simulation, then one real example |
| Limits | 10 percent | where not to use it |

## Showing a theorem

Put one line of English on the slide above the formula: "Error shrinks like one over root n, and grows only with the square root of the shift bound." Colour the term in the formula that the sentence talks about. Delete constants and logarithms if you say that you did.

## The plot that carries the talk

Predicted curve as a line, measured error as points with intervals, log axes labelled with the quantity. People trust a theory slide more after seeing the points fall on the line, and more still if you show where they leave it.

## Skip the proof, keep the trick

If a new technical device makes the result work, spend one slide on the intuition: what quantity is controlled and why the classical argument could not. Offer the details at the poster.

## Questions from statisticians and learners

- What happens when the model is misspecified?
- Is the rate minimax optimal?
- How was the tuning parameter chosen in the experiments?
- Does the guarantee hold in finite samples or only asymptotically?
- What is the computational cost compared with the simple baseline?
- Did the dimension appear in that constant?

Prepare a backup slide for each. If the answer is unknown, say so and say what you would try.

## Output

```text
[Talk] length <from chairs>, slides <n>
[Opening failure case] <one sentence>
[Result in words] <one sentence>
[Key plot] <description>
[Backups] <questions covered>
```

## Reverify each cycle

- Which papers get talks and the slot rules.
