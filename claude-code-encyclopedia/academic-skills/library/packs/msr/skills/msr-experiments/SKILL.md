---
name: msr-experiments
description: Use when designing or stress-testing the empirical core of an MSR study: sampling, identity merging, labels, temporal splits, baselines, confounds and statistics. Does not run the mining.
---

# MSR experiments

## Sampling

Say what population you want to speak about, then how your frame differs. Stars measure attention, not engineering practice. Filtering for "active, popular, non-fork" projects is fine if the claim is about such projects.

## Hazards particular to repository data

| Hazard | Symptom | Check |
|---|---|---|
| Rewritten history | Dates out of order, squashed authors | Compare commit and author dates |
| One person, many identities | Inflated contributor counts | Merge on e-mail and name rules, hand-check a sample |
| Bots and agents | Very regular activity | Account type, naming patterns, manual review |
| Moved or renamed files | Churn resets | Rename detection in history |
| Issues used as chat | "Bug" is a question | Label a sample |
| Deleted accounts and repositories | Survivor bias | Count losses between listing and download |
| Platform migration | Activity appears to stop | Look for mirrors and notices |

## Validate every heuristic

A keyword rule for "bug fix" is a classifier. Sample its positives and some negatives, label them by two people, and report precision, an estimate of recall and agreement. If precision is 0.62, carry that into the interpretation.

Sample size for a proportion, to plan labelling:

```python
from math import ceil
def n_for(margin, p=0.5, z=1.96, N=None):
    n = z*z*p*(1-p)/margin**2
    return ceil(n if N is None else n/(1+(n-1)/N))
print(n_for(0.05), n_for(0.10), n_for(0.05, N=2000))
```

It prints 385, 97 and 323.

## Predictive studies

- Split by time, never randomly, when the model would be used on the future.
- Group by project for cross-project claims.
- Include a baseline that costs nothing: last outcome, file size, majority class.
- Report measures that respect imbalance, with the positive rate printed beside them.
- For language models, check whether the test items predate the training cutoff, and run a subset written after it.

## Causal language needs a design

Interrupted time series, difference in differences with a matched control group, or a natural experiment. Say what assumption makes it causal and show a placebo or pre-trend check. Otherwise report associations with confounders controlled: size, age, team, domain.

## Nested data

Commits sit inside developers inside projects. Use mixed models or aggregate to the level of the claim. A test over a million commits treated as independent is a mistake reviewers know well.

## Mixed methods

Pair the counts with a coded sample or short interviews to explain the mechanism. Human participants bring the ACM policy on research with people, which authors declare at submission.

## Worked critique, invented study

Claim: "Adding a code of conduct increases newcomers." Problems: projects add one when they are already growing. Better: matched projects with similar prior trends, twelve months each side, newcomers per month, and a placebo date.

## Output

```text
[Population vs frame] <gap>
[Heuristics validated] <name: precision, n>
[Split] temporal / grouped / random (justify)
[Strongest confound] <one> and control
```

## Reverify each cycle

- Policy on human participants and any new ethics requirement.
