---
name: interspeech-experiments
description: Use when designing or auditing Interspeech experiments: splits, baselines, metrics for ASR, TTS, speaker and health tasks, significance tests and listening studies. Does not run training.
---

# Interspeech experiments

The organisers publish success guidelines. They are recommendations, and an unmet one is not by itself grounds for rejection, but a reviewer will read your paper with them in mind: https://interspeech2027.org/for_authors/guidelines/

## What they ask for results

Metrics explained, model initialisation, some significance measure or confidence intervals, compute and average runtime for training and inference, parameter counts. With hyperparameter search: final numbers on held-out data not used for tuning, best configurations, ranges and selection criteria.

## Splits first

| Task | Split by | Common leak |
|---|---|---|
| ASR | speaker and ideally text | same prompts read in train and test |
| Speaker verification | speaker | same session or channel across trial pairs |
| Emotion or health | speaker, then session | multiple clips of one person on both sides |
| TTS | utterance and, for zero-shot, speaker | reference audio containing the target sentence |
| Enhancement | speech, noise and room | test noise segments cut from training noise files |

Write the split lists to files. The guidelines suggest releasing them as supplementary material when they are not already public.

## Metrics by family

- **Recognition.** WER or CER, with the text normalisation stated. A one-line change in normalisation can outweigh the method.
- **Speaker and language.** EER plus a detection cost with its priors.
- **Synthesis and conversion.** A listening test for any naturalness claim. Automatic predictors of opinion scores are supporting evidence only.
- **Enhancement.** Intrusive measures such as PESQ, STOI or SI-SDR, plus the effect on a downstream recogniser or listeners if you claim usefulness.
- **Health and paralinguistics.** Balanced accuracy or AUC, per-speaker aggregation, and the class counts.

## Significance that matches the data

Utterances from one speaker are not independent. Bootstrap over speakers or conversations, not over utterances. For two recognisers on the same test set, McNemar's test appears in the guidelines' examples; so do ANOVA, error bars and bootstrapping.

```python
import random
def speaker_bootstrap(err_a, err_b, words, spk, n=2000, seed=0):
    ids = sorted(set(spk)); rng = random.Random(seed); diffs = []
    by = {s: [i for i, x in enumerate(spk) if x == s] for s in ids}
    for _ in range(n):
        idx = [i for s in rng.choices(ids, k=len(ids)) for i in by[s]]
        w = sum(words[i] for i in idx)
        diffs.append(sum(err_a[i] - err_b[i] for i in idx) / w)
    diffs.sort()
    return diffs[int(0.025 * n)], diffs[int(0.975 * n)]
```

If the interval covers zero, say that the difference is not established on this test set.

## Listening tests

Report listeners (number, language background, recruitment, payment), headphones or not, stimuli count, randomisation, attention checks and exclusion rule fixed in advance. Anchor and reference conditions make scores interpretable. State ethics approval or why none was needed.

## Baselines

Compare with a strong public system run under your conditions, and with your own system minus the new part. When you copy a published number, confirm the same split, normalisation and scoring script, and say it is copied.

## Output

```text
[Splits] unit <x>, leak checks <done>
[Primary metric] <x> with <test or interval>
[Baselines] <public> and <ablation>
[Listening] n=<n> or none claimed
[Gaps] <guideline items not met and why>
```

## Reverify each cycle

- Guideline list and whether any item became mandatory.
