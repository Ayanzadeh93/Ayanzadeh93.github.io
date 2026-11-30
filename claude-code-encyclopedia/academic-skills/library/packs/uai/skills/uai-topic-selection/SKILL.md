---
name: uai-topic-selection
description: Use when deciding whether work belongs at UAI. Tests what is uncertain, how it is represented, and what decision or inference changes. Does not format.
---

# UAI topic selection

Use this first. On 29 November 2026 auai.org had no page for UAI 2027 (the uai2027 address returned 404). The newest call is for August 2026.

Call: https://auai.org/uai2026/call_for_papers

## Three questions

UAI concerns learning and reasoning in the presence of uncertainty, in theory, methodology, and applications across AI, machine learning, and statistics.

1. **What is uncertain?** A parameter, a structure, a cause, a future, another agent's intent, the model itself. Name it as a quantity.
2. **How is it represented?** Distribution, set, interval, graph, belief, bound, sample. And what is lost by this choice.
3. **What is done with it?** Inference, decision, design, explanation, abstention. What would go wrong without it?

A paper with an answer to the first only is machine learning with noise. With the first and second it is statistics. UAI wants the third, or a theorem that makes it possible.

"We also report standard deviations" is not uncertainty. "We use a Bayesian network as a classifier" may not be either.

## Homes inside UAI

| Theme | Core question |
|---|---|
| Graphical models and inference | What can be computed, exactly or with guarantees? |
| Causality | What is identified, from what, under which assumptions? |
| Bayesian methods, probabilistic programming | Is the posterior right, and how would we know? |
| Calibration, conformal, distribution-free | Which guarantee, marginal or conditional? |
| Decision making, bandits, planning | Regret or value, with which information? |
| Uncertainty in deep and language models | Does it say anything true about error? |
| Generative models | Which distribution, how far from it? |
| Imprecise and non-classical | What does it allow that probability does not? |

## A test before writing

Take your main figure and remove every sign of uncertainty from it: bands, intervals, distributions, probabilities. If the message of the paper survives, the uncertainty was decoration and another venue will value the work more. If the message collapses, describe in two sentences what collapsed. Those sentences are the introduction.

For a theory paper do the same with the theorem: replace the distribution by a point. If what remains is still interesting, ask whether COLT or AISTATS is the better reader.

## Neighbours

AISTATS for statistics with computation. NeurIPS, ICML, ICLR for learning. COLT for bounds. AAAI, IJCAI for AI broadly. KR for logic. CLeaR for causality. ICAPS for planning. JMLR, TMLR, Bayesian Analysis for length. Work rejected at ICML in spring arrives too late for a February deadline, so UAI is usually a first choice and not a second.

## Output

```text
[UAI fit] yes / <venue>
[Uncertain quantity] <x> · [Representation] <x>, loses <x>
[Use] <decision or inference>, without it <failure>
[Theme] <one> · [Theory / method / application]
[One co-author will review] <name>
```

## Reverify each cycle

- The call for the coming edition: none was public.
