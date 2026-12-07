---
name: icme-experiments
description: Use when designing ICME evaluation for multimedia methods: objective metrics, subjective tests, cost, ablations and cross-data checks that fit two pages. Does not report results.
---

# ICME experiments

Multimedia claims are about what people see and hear, and about what it costs to deliver. Evaluate both.

## Pick metrics by claim

| Claim | Minimum evidence |
|---|---|
| Looks or sounds better | A full-reference or perceptual metric plus a rating study or a justified reason for none |
| Compresses better | Rate-distortion curves and BD-rate against a named codec and preset |
| Understands content better | Task metric on at least two datasets |
| Generates well | Distribution metric, alignment metric, and human preference |
| Runs live | Latency per frame or segment on stated hardware, plus quality at that setting |
| Detects manipulation | Cross-dataset and cross-compression tests |

## Subjective tests

State the protocol, number of raters, what they saw, randomisation, and how outliers were handled. Report intervals. Twenty comparisons by lab members who know the system are not evidence. Follow your institution's ethics process before you recruit.

## Baselines

Use the strongest recent one with released code and tune it as much as your method. If you copy numbers from a paper, mark them and check that resolution, split and preprocessing match.

## Ablation in half a page

One row per idea, each removed alone. Add one row that replaces your module with the simplest alternative.

## Variation

Run at least three seeds where training is cheap enough. Where it is not, give a bootstrap interval over test items.

## Failure

Show one failing example in the paper and a few in the supplement. Say what they share.

## Traps specific to media

| Trap | Effect | Guard |
|---|---|---|
| PSNR on RGB for one method and on luma for another | Gains of a dB from bookkeeping | One script, stated channel |
| Different resize kernels | Metric shifts for generation | Same preprocessing for all |
| Clips from one source video in train and test | Inflated accuracy | Split by source and speaker |
| Louder output | Raters prefer it | Loudness normalise |
| Timing without warm-up or sync | Wrong latency | Warm up, synchronise, report batch size |
| Test set used for early stopping | Optimism | Hold out validation |

## A split check

```bash
# lists source ids present in both splits; columns: file,source_id
command -v comm >/dev/null || { echo "STOP: comm missing"; exit 1; }
for f in train.csv test.csv; do [ -s "$f" ] || { echo "STOP: $f missing or empty"; exit 1; }; done
comm -12 <(tail -n +2 train.csv | cut -d, -f2 | sort -u) <(tail -n +2 test.csv | cut -d, -f2 | sort -u) | head
```

Any output is leakage to explain or remove.

## Output

```text
[Claim -> evidence] <rows>
[Subjective] protocol <x>, raters <n>, or reason for none
[Cost] <metric> on <hardware>
[Gaps] <what a reviewer will ask>
```

## Reverify each cycle

- Rebuttal rules on new results, since they limit what you can add later.
