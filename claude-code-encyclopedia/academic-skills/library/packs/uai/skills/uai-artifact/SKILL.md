---
name: uai-artifact
description: Use when preparing UAI code and data: anonymous ZIP in review, public links in the final version. No artifact evaluation is described. Does not verify proofs.
---

# UAI artifact

Use this before February and in June.

Instructions: https://www.auai.org/uai2026/submission_instructions · Final: https://www.auai.org/uai2026/camera-ready_instructions

Authors are strongly encouraged to make code and data available. The pages describe no artifact evaluation and no badges. Reproducibility is considered in judging. Reviewers need not consider the ZIP.

## In review

ZIP of at most 50 MB. No external links that could reveal authors: they are forbidden, in the supplement as well.

```bash
W=$(mktemp -d) && git archive HEAD | tar -x -C "$W" && cd "$W" && pwd
find . -name '*.ipynb' -exec python3 -c "import json,sys; d=json.load(open(sys.argv[1])); print(sys.argv[1], {k:v for k,v in d.get('metadata',{}).items() if k not in ('kernelspec','language_info')})" {} \;
grep -RInEi '@[a-z0-9.-]+\.(edu|com|org|net|ac\.[a-z]{2})|copyright \(c\)|/home/|/Users/|wandb|https?://(www\.)?github\.com/[a-z]' . | head -20
zip -qr ../uai_supplement.zip . && du -h ../uai_supplement.zip
```

## A repository for a sceptic

A reviewer of an inference paper wants to turn the knobs. Give them `play.py`: generates from the model, runs the method, prints truth and estimate with interval. Parameters on the command line, two seconds to run. Then:

```text
play.py            small, two seconds, all knobs
theorems/          numerical tests, one per statement, named as in the paper
sim/               worlds 1 and 2, the dial
real/              loaders, no data that may not be shared
figures/           one script per figure, reading results/
results/           stored, so that figures need no computation
rivals/            wrappers with versions and the tuning record
```

`theorems/` is unusual and persuasive: each test prints both sides of an inequality for random instances.

## Samplers and solvers

Pin versions. State tolerance. Different BLAS libraries change low digits and occasionally the path of an algorithm. Say what should be equal exactly, and what within what.

## After acceptance

Links to code and video may be given on OpenReview and in the text. Deposit with a DOI, licence, and a citation file with the PMLR volume when known. Remove the anonymous copy. Put `play.py` at the top of the README. It will be the first and often the only thing people run.

## Data about people

Health and social data are frequent in causal papers. Share code that runs on a synthetic twin, with a note on how the twin differs. Terms of the source decide, and an ethics approval covers analysis, not release.

## Output

```text
[UAI artifact] ZIP <MB of 50>, anonymous, no external links
[play.py] <seconds>, knobs <n>
[theorems/] tests <n of n statements>
[Figures] from stored results: yes/no
[Final] DOI <x>, licence <x>, links on OpenReview
[Private data] synthetic twin <yes/no>, differences stated
```

## Reverify each cycle

- ZIP size, link rule, and whether evaluation appears.
