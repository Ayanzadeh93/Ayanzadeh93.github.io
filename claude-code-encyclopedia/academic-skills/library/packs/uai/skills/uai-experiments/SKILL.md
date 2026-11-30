---
name: uai-experiments
description: Use when designing UAI experiments that test claims about uncertainty: known truth, violated assumptions, calibration, decisions, and cost. Does not archive them.
---

# UAI experiments

Use this after the claims table.

Instructions: https://www.auai.org/uai2026/submission_instructions

## Four worlds

**1. Truth known, assumptions hold.** Simulation from the model. Shows that the code is right and the theorem is about this algorithm. Coverage, bias, rate on a log-log plot with the predicted slope drawn.

**2. Truth known, assumptions violated, by a dial.** Turn the dial for the assumption that worries readers, from none to severe. Plot degradation. The most informative figure of the paper, and the most often absent.

**3. Semi-synthetic.** Real covariates, constructed outcomes or graph. State what was constructed, as results can be designed this way. Use other people's generators if they exist.

**4. Real, with something checkable.** A trial beside observational data, a later time, a held-out intervention, an expert's answer given beforehand.

## Measuring uncertainty

| Claim | Measure | Beware |
|---|---|---|
| Calibrated probabilities | Reliability with binning stated, proper scores | ECE alone |
| Intervals | Coverage **and** width, by group and size | Marginal only |
| Posterior | Simulation-based calibration, comparison with long MCMC | Predictive score only |
| Out-of-distribution | Several shifts, near and far | One easy pair of datasets |
| Decisions | Utility or regret, with cost stated | Accuracy as proxy |
| Causal effect | Error against truth or bound, sensitivity analysis | Agreement with a published estimate |
| Structure | By edges, orientation, and by consequences | One metric |
| Identification | Example where it is not | |
| Language-model confidence | Relation to error on checkable items, per domain | Self-reports |

Proper scoring rules first. Any number estimated from samples has its own uncertainty: show it.

## Computation

Wall time at sizes until it fails, against the best exact or approximate method. Memory. Dependence on treewidth, dimension, accuracy. Convergence diagnostics for samplers, with chains and effective size. For variational methods, what is lost.

## Fairness to rivals

Same information. Priors chosen in the same manner. Same tuning budget, with the budget written. A method given the true noise level is an oracle: mark it.

## Theory papers

One experiment is enough if it shows the constant, the tightness, or the violated assumption. None is acceptable if the claims table has only theorems. Decorative experiments take space from proof ideas.

## Output

```text
[UAI evidence] claim <c> -> world <1-4> -> figure
[Dial] assumption <n> turned, degradation plotted
[Measure] proper score <x>, coverage and width by group
[Rivals] same information and budget; oracle marked
[Cost] until failure at <size>
[Own uncertainty] of reported numbers shown
```

## Reverify each cycle

- Reproducibility expectations in the instructions.
