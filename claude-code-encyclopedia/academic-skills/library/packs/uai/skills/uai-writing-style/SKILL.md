---
name: uai-writing-style
description: Use when writing UAI prose: assumptions as a first-class object, notation in a box, claims matched to evidence, and proof ideas inside eight pages. Does not set style files.
---

# UAI writing style

Use this on the main part. Reviewers base their assessment primarily on it, without appendices.

Instructions: https://www.auai.org/uai2026/submission_instructions

## What they judge

Technical correctness, novelty, whether claims are supported by convincing evidence, clarity. Reproducibility and ethical aspects are considered, and context with all directly relevant citations is expected. The instructions ask that papers **state their main claims clearly and offer evidence for them**. Make this literal:

| Claim | Kind | Where supported |
|---|---|---|
| C1 "The bound holds without independence of noise" | Theorem | Thm. 2, proof idea p. 4 |
| C2 "It is tight up to a constant" | Construction | Prop. 3 |
| C3 "Estimation is feasible at 10^5 variables" | Experiment | Fig. 3 |
| C4 "Calibration improves decisions" | Experiment | Tab. 2 |

Four lines in the introduction. If a row has no third cell, remove it.

## Assumptions

Number them. After each, one sentence in words, one example where it holds, one where it fails. "Assumption 2 (positivity). Every treatment is possible for everyone. Holds in the trial. Fails for patients over 80, who never get the drug." Then, in each result, list by number those that it uses. Readers at this venue look for the missing one.

## Notation

A box on page 2 with ten symbols. Random variables, values, parameters, estimates, and graphs visibly different. Conditioning and intervening never by the same mark. State what is random in each expectation.

## Proofs in the body

Not the algebra. The idea: which inequality carries the weight, where the assumption is used, why the obvious approach fails. Five to ten lines for each main result. The instructions warn that enough detail, including proofs or sketches, must be in the main part to convince.

## Uncertainty words

"Confidence", "credible", "prediction", "calibrated", "epistemic", "aleatoric", "robust", "identified", "consistent", "valid": give each its definition at first use. Marginal coverage is not conditional coverage. A posterior is not a truth about frequency. A variance over seeds is none of these.

## Language models

Permitted as a general tool to help writing. Authors take full responsibility, including for text that could be construed as plagiarism. Models cannot be authors. A proof written by a model is still your proof: check each step and each cited lemma.

## Output

```text
[UAI prose] <section>
[Claims table] <n>, each with kind and place
[Assumptions] numbered <n>, holds/fails example each, used-by lists
[Notation box] p. 2 · [Proof ideas] in body <n of n>
[Terms defined] <list>
[Context] directly relevant work cited
```

## Reverify each cycle

- Judgement criteria and the language-model sentence.
