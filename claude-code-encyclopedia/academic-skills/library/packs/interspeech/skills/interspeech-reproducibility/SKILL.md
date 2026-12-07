---
name: interspeech-reproducibility
description: Use when making an Interspeech result repeatable: data description, splits, configurations, compute, versions and ethics notes inside a tight page limit. Does not package code for release.
---

# Interspeech reproducibility

## The published checklist, mapped to places

The success guidelines are advisory. Use them as a map so nothing is lost between the paper and the supplement.

| Item asked | Where it goes in 4 pages |
|---|---|
| Claims, assumptions, limitations | Introduction and conclusion |
| Reason for each model choice, references | Method |
| Languages, durations, counts, label balance | Data paragraph or table |
| Split definitions | Text, full lists in supplement |
| Preprocessing and exclusion criteria | Data paragraph |
| Pretrained model links, or training data of private ones | Setup, footnote |
| Metrics, initialisation, intervals | Setup and results |
| Hardware, runtime, parameter count | One sentence plus a table column |
| Search ranges and selection rule | Setup, details in supplement |
| Code availability and software versions | End of setup |

Remember anonymity: a link to a lab-named model hub breaks the review. Use an anonymised copy or promise release.

## Things that silently change speech results

- Sampling rate and the resampler used.
- Voice activity detection settings and silence trimming.
- Loudness normalisation before listening tests.
- Text normalisation and the scoring script.
- Feature extraction parameters: window, hop, mel bins.
- Augmentation noise and impulse response sources.
- Checkpoint selection: last epoch, best development, or average.
- Decoder settings: beam, language model weight, temperature for generative models.

Record each in a run file even if only half reach the paper.

## Generative systems

For synthesis or speech language models that sample, report how many samples per prompt, whether you picked the best, and the seed policy. Cherry-picked demo audio presented as typical output is a form of overclaiming that reviewers increasingly look for.

## Ethics and consent

The author code of ethics asks authors to keep their code and a log of the data that produced the results, and allows ISCA to request proof of ethics committee approval or participant consent. New recordings need a description of subjects, annotator instructions and quality control, plus a statement on whether approval was needed. Write that statement even when the answer is no.

## Output

```text
[Reproducibility] items covered <n of 10>
[In paper] ... [In supplement] ... [Withheld] <item, reason>
[Ethics statement] present / missing
[Run log] kept yes/no
```

## Reverify each cycle

- Guideline items and ethics code revision date.
