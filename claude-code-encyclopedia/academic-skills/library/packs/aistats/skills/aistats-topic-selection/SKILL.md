---
name: aistats-topic-selection
description: Use when judging whether a result suits AISTATS rather than NeurIPS, ICML, UAI, COLT or a statistics journal, or whether a published journal article can come as a poster. Tests the statistical content. Does not draft the paper.
---

# AISTATS topic selection

## What the call is after

The 2027 call asks for work where artificial intelligence, machine learning and statistics meet, and says the conference was set up in 1985 to broaden research by exchange among those fields. Its listed topics run from learning algorithms, probabilistic methods, learning theory and statistics, deep learning and reinforcement learning to causality, fairness, privacy, robustness and applications.

A topic match is easy to claim. The harder question is whether a statistician and a machine learning researcher would both find something to use.

## Three probes

1. **Is there an estimand, a risk, or a distributional statement?** A paper that defines what is being estimated or bounded gives reviewers something to check.
2. **Does uncertainty matter to the conclusion?** Rates, intervals, calibration, posterior behaviour, sample complexity and regret all count.
3. **Would the result survive a change of benchmark?** If the whole contribution is a leaderboard position on one dataset, the fit is weak.

These probes are advice. The review form itself asks for soundness, clarity, and contribution, where the top contribution score mentions influence beyond a single sub-area of AI and statistics.

## Choosing among venues

| Your paper's weight | Natural home |
|---|---|
| Method with guarantees plus targeted experiments | AISTATS |
| Large empirical advance in deep learning | NeurIPS, ICML or ICLR |
| Probabilistic reasoning, graphical models, causality with an AI flavour | UAI or AISTATS |
| Sharp upper and lower bounds with no experiments at all | COLT, ALT, or AISTATS if the model is statistically motivated |
| Long methodological development with complete asymptotics | a statistics journal or JMLR |
| Domain application with routine modelling | a domain venue |

The comparison is judgment, not an AISTATS statement.

## The journal-to-conference route

If the work already appeared in a journal, a separate track lets you show it as a poster without new review. It is open now.

| Requirement | Detail |
|---|---|
| Journals | Annals of Statistics, Biometrika, JASA, JMLR, JRSS Series B |
| Date | published or accepted after 1 January 2025 |
| History | not built on your own archival conference paper; not shown at an earlier AISTATS journal track, nor shown or scheduled at a sister conference's journal track |
| Proof | working link on the journal site |
| Deadline | 18 January 2027 AoE, stated as firm; answers by 24 January |

If requests exceed capacity, early-career authors are prioritised and preference goes to people without an AISTATS 2027 paper.

## Worked judgement calls

**A faster variational inference routine for hierarchical models.** Fits well if you show when the approximation is poor and compare posterior quality, not only runtime.

**A conformal prediction wrapper for a language model.** Fits if the coverage guarantee is stated with its exchangeability assumption and tested where that assumption is stressed.

**A fine-tuned model that wins a medical benchmark.** Weak here unless it teaches something about estimation, shift or uncertainty.

## Output

```text
[AISTATS fit] good / arguable / poor
[Statistical object] <estimand, risk, bound or none>
[Route] proceedings (closed for 2027) / journal poster / elsewhere
[Gap to close] <one item>
```

## Reverify each cycle

- Topic list, journal list and journal-track window.
