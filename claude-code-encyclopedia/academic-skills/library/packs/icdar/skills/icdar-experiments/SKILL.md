---
name: icdar-experiments
description: Use when designing ICDAR evaluations: official splits, CER and WER normalisation, detection and table metrics, writer or template disjoint tests, and foundation model baselines. Does not run them.
---

# ICDAR experiments

## Match the metric to the task

| Task | Usual measures | State |
|---|---|---|
| Line or page recognition | CER, WER | case, punctuation, whitespace, Unicode form |
| Text detection and spotting | precision, recall, H-mean | overlap threshold, don't-care regions, lexicon |
| Layout analysis | mAP or pixel and region measures | class list, thresholds |
| Table structure | structure and adjacency based scores | whether cell content counts |
| Key information extraction | field level F1 | exact or normalised match |
| Document question answering | edit distance similarity or accuracy | answer normalisation |
| Verification, forensics | EER, operating points | skilled or random forgeries |

Using the community's evaluation script, unchanged, settles most disputes. Give its source and version.

## Normalisation changes numbers

Historical transcriptions differ in how they treat abbreviations, long s, diacritics and line-end hyphens. Report the rules, and where feasible give CER both raw and normalised.

```python
import unicodedata
def norm(s, fold_case=False):
    s = unicodedata.normalize("NFC", s)
    s = " ".join(s.split())
    return s.casefold() if fold_case else s
```

Apply the same function to references and predictions of every system compared.

## Splits that mean something

- Handwriting: unseen writers.
- Forms and invoices: unseen templates or issuers, otherwise the model learns positions.
- Historical collections: unseen volumes or scribes.
- Synthetic training: no overlap of fonts or corpus text with test.

Report the in-distribution and the held-out result side by side when both are informative.

## Baselines in a model-rich year

Include a specialised system of the kind practitioners use and a general multimodal model if your claim concerns understanding. For hosted models record the model name, the date of the calls, the prompt, image resolution and post-processing, because the service will change.

## Contamination

Public benchmarks may sit in a pretrained model's training data. Say what you checked, and add a small private or newly collected set when the conclusion depends on generalisation.

## Cost

Report pages per second, memory and input resolution. An accurate model that cannot process an archive of a million pages is a different tool from one that can.

## Variance

Several seeds for small datasets; bootstrap over pages or writers, not characters, since characters on a page are highly correlated.

## Ablation

One row per design claim. If synthetic pretraining and the new decoder arrived together, separate them.

## Worked judgment

Your table recogniser beats the best published score by 0.3 points (illustration) on one benchmark. That is inside typical seed variation. Either show a second benchmark or a class of tables, such as borderless ones, where the margin is large, and frame the claim around it.

## Output

```text
[Metric + script] <x, version>
[Normalisation] <rules>
[Split] unit <writer/template/volume>
[Baselines] specialised <x>, general <x, date>
[Uncertainty] <method>
```

## Reverify each cycle

- Benchmark versions and competition protocols.
