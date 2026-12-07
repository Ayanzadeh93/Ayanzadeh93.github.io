---
name: aistats-artifact
description: Use when releasing code, simulation scripts or data linked to an AISTATS paper, either anonymously for review or publicly with the PMLR version. Does not claim evaluation badges.
---

# AISTATS artifact

## Position of the conference

The 2027 pages read on 2026-12-07 describe no artifact evaluation, no badges and no obligation to publish code. Code and data are named as possible supplementary material, and reviewing submitted code is optional for reviewers. Release is therefore your choice, and a good one for a methods paper.

## What readers of a statistics-flavoured method need

| Piece | Why |
|---|---|
| A function with a documented signature | people want to run it on their own data |
| The exact simulation scripts | rates and coverage claims are checked this way |
| Defaults and the rule that picks them | results often hinge on a bandwidth or penalty |
| A tiny example with expected output | confirms installation |
| Environment file | numerical libraries change behaviour |
| Licence | permits reuse |

An R or Python package is worth the effort if you expect applied users; a folder of scripts suffices to reproduce figures.

## Repository shape

```text
src/estimator.py        the method
experiments/fig1.py     one script per figure, writes results/fig1.csv
experiments/run_all.sh  order and rough run time of each
results/                committed csv files behind the paper
tests/test_small.py     seconds, fixed seed, tolerance stated
LICENSE  README.md  requirements.txt
```

## Tolerances, not exact matches

Floating point results can differ across machines. State the expected value and an acceptable range, and test the statistical property (coverage between two bounds) instead of the ninth decimal.

```python
def test_coverage():
    cover = simulate(n=500, reps=400, seed=1)   # your function
    assert 0.91 <= cover <= 0.99
```

## Data you cannot share

Give the access route, the preprocessing code and a synthetic stand-in that has the same schema. Say plainly that the real-data table cannot be rerun without access.

## Anonymous at review, named later

During review the code had to travel inside the supplement or at a location that revealed nothing. For the camera-ready, replace that with a stable public link, preferably with an archived release that has a DOI, and cite the dataset versions you used.

## Statements about tools

If generative tools wrote or edited software, the call lists code creation among recommended disclosures and method implementation among required ones. Keep tests that a human wrote for the core estimator; an implementation checked only by the tool that produced it is not checked.

## Output

```text
[Release] public / anonymous / none, reason
[Figure scripts] <covered/total>
[Quick test] runs in <time>, passes yes / no
[Archive id] <doi or pending>
[Withheld] <items and why>
```

## Reverify each cycle

- Whether code policy or evaluation has been added.
