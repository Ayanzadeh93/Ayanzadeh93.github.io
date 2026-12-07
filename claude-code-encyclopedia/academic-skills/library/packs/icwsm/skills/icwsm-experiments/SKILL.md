---
name: icwsm-experiments
description: Use when designing the empirical core of an ICWSM study: sampling, annotation, classifier validation on the target data, causal designs, network and temporal analysis, and robustness. Does not run analyses.
---

# ICWSM experiments

## Begin with how the data came to exist

State the platform, access route, query or seed list, time window, languages, filters and what the filters drop. A sample defined by keywords selects people who use those words; say what that does to your conclusion.

## Annotation

| Item | Report |
|---|---|
| Codebook | definitions and boundary examples |
| Annotators | number, background, training, pay |
| Sample | how items were chosen, including rare classes |
| Agreement | a chance-corrected statistic per label |
| Disagreement | adjudication or kept as a distribution |

## Validate models where you use them

A classifier trained on one platform or year carries unknown error to another. Label a random sample from your own data and report precision and recall per class. If an LLM does the labelling, treat it as an annotator to be validated: fixed model version and prompt, compared with human labels, with failures shown. The 2027 scope rules require that LLM tools for web data be evaluated on web data.

## Error propagates into estimates

If a classifier with imperfect precision feeds a regression, the coefficient can be biased, and differently across groups. Check error by group and, where possible, correct using the labelled sample.

```python
# prevalence corrected for classifier error (Rogan-Gladen)
def corrected(p_obs, sensitivity, specificity):
    return (p_obs + specificity - 1) / (sensitivity + specificity - 1)

print(corrected(0.12, 0.80, 0.95))   # illustrative inputs, about 0.093
```

## Causal designs

| Design | State and test |
|---|---|
| Difference in differences | parallel pre-trends, anticipation, spillover |
| Regression discontinuity | manipulation of the threshold |
| Matching or weighting | overlap, balance, sensitivity to hidden confounding |
| Interrupted time series | other events in the window |
| Online experiment | preregistration if used, consent, power |

## Networks and time

- Observed networks are samples; say how missing nodes or edges would change centrality or community results.
- Compare against a suitable null model, not against zero.
- Posts by one account are not independent. Cluster errors or model the account.
- Heavy tails make means unstable; report medians or model the distribution.

## Many tests

If you test dozens of linguistic categories or communities, correct for multiplicity or declare the analysis exploratory. Give effect sizes in units a reader understands.

## Robustness that reviewers ask for

Different time window, another keyword list, a second classifier or threshold, removal of the most active accounts, a placebo outcome. Run the ones that could overturn the result and report them whichever way they fall.

## Output

```text
[Sample] <definition>, known exclusions <list>
[Validation on own data] precision <x>, recall <x>, n <n>
[Design] <name>, assumptions checked <list>
[Dependence handled] yes / no
[Robustness] <tests: held / failed>
```

## Reverify each cycle

- Checklist questions that bear on method.
