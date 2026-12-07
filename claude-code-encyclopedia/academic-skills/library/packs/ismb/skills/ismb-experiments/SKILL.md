---
name: ismb-experiments
description: Use when designing ISMB benchmarks and biological validation: homology-aware splits, simulation versus real data, baselines with tuned parameters, statistics and leakage. Does not run analyses.
---

# ISMB experiments

## Leakage is the first thing to rule out

Biological data are full of relatives. Random splits put near-copies on both sides.

| Data | Split by | Check |
|---|---|---|
| Protein sequences or structures | Cluster at an identity threshold, or by family | Report the threshold and the clustering tool |
| Genomic windows | Chromosome | Paralogs and repeats can still cross |
| Patient samples | Patient, then study or site | Batch aligned with label |
| Drug and target pairs | New drug, new target, new pair, reported separately | Which scenario the claim means |
| Single cells | Donor or experiment | Cells of one donor in both folds |

## Simulation plus real

Simulated data give ground truth and show where a method breaks. Real data show whether it matters. Use both: simulate with parameters you state and vary the ones that favour you, then confirm on real data using an orthogonal reference such as a curated set, a different technology or a validated subset.

## Fair baselines

- Run each tool at a released version, with its recommended settings, and tune it with the same budget you gave yours.
- Give every tool the same input, threads and memory.
- Include a trivial baseline: nearest homolog, majority class, mean expression. Surprisingly strong trivial baselines are a known embarrassment in this field.
- Report runs that failed, and why.

## Metrics

Under heavy class imbalance, report precision and recall or the area under that curve alongside ROC. For rankings, state the cut-off a user would apply. For algorithms, give wall time, CPU time, peak memory and output accuracy together; speed without accuracy is not a result.

## Statistics

- Paired comparisons across datasets or folds, with the number of units stated.
- Multiple testing correction when you screen genes, variants or conditions.
- Effect sizes with intervals beside any p value.
- Independent replicates, not pseudo-replicates: 10,000 cells from three mice are three animals.

## Biological case study

One case should test the method, not decorate it. Choose it by a rule stated in advance, for example the highest ranked predictions not present in training annotations, and report how many of the top ten have independent support, including those that do not.

## Ablation

Remove each idea in turn. If pruning, indexing and scoring were all changed, a table with each one switched off tells the reader which matters.

## Worked decision

A function prediction model reaches an F score of 0.71 (illustration) with random splits and 0.52 with family-held-out splits. Report both, lead with the second if the claim is about novel proteins, and say what the first measures. Reviewers who would have found this themselves will trust you more for showing it.

## Human data

State approvals and access conditions for controlled data, and make sure no figure or supplement exposes individuals. Privacy is itself a listed area, and its reviewers look.

## Output

```text
[Split] unit <x>, threshold <x>, leakage check <result>
[Data] simulated <settings>, real <accessions>, orthogonal truth <x>
[Baselines] <tool version, tuning budget>
[Statistics] <test, correction, n>
[Case study] selection rule <x>
```

## Reverify each cycle

- Whether the call adds benchmark or reporting requirements.
