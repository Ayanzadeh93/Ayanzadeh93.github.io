---
name: icdar-reproducibility
description: Use when documenting an ICDAR experiment so others can repeat it: data versions, preprocessing, annotation rules, training detail and anonymous code links. Does not release the code.
---

# ICDAR reproducibility

## No checklist found

The conference pages read on 2026-12-07 state no reproducibility checklist or code requirement. They permit GitHub links for data and code during review. What follows is good practice that reviewers in this field reward.

## The five places results get lost

1. **Image preparation.** Binarisation, deskewing, resizing, padding, colour. Say the order and parameters.
2. **Segmentation given or predicted.** Line level numbers with ground truth boxes are not page level numbers.
3. **Transcription conventions.** The normalisation and the character set.
4. **Synthetic data.** Fonts, text corpus, degradations, count.
5. **Post-processing.** Lexicons, language models, rules written after looking at errors.

If any rule in item 5 was shaped on test pages, say so and remove it.

## A compact protocol table

Put this in the paper; it costs a third of a page.

| Item | Value (invented example) |
|---|---|
| Data | Collection X, release 2, official split |
| Input | greyscale, height 64, width up to 2048 |
| Characters | 112, NFC |
| Synthetic | 2 M lines, 80 fonts |
| Optimiser | AdamW, 3e-4, 100 epochs |
| Selection | best validation CER |
| Hardware | one 24 GB GPU, 14 h |

## Hosted models

For results from a service: provider, model identifier, query dates, full prompt, parameters, retries and how unparseable answers were scored. Counting only parseable answers inflates accuracy; count failures as errors.

## New annotation

Publish the guideline with the data. Report how many annotators, their expertise, how disagreements were resolved and an agreement figure on a doubly annotated subset.

## Code during review

A link is allowed, and reviewers are advised not to hunt for identities, but a repository under your university's name tells them anyway. Use a fresh anonymous account or archive.

```bash
D=release
[ -d "$D" ] || { echo "STOP: no folder $D"; exit 1; }
grep -rnIE '/home/|/Users/|[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' "$D" | head
[ -d "$D/.git" ] && echo "REMOVE .git: history names the authors"
find "$D" -name '*.ipynb' | head
```

Notebooks keep outputs and paths; clear them.

## Data you cannot share

Many documents are private: medical forms, identity papers, bank records. Never publish them, including as figures. Share the code, a synthetic generator that mimics the layout, and results on a public set.

## Re-run test

Before submitting, regenerate the main table from a clean checkout. A mismatch found now costs an hour; found at the poster it costs trust.

## Output

```text
[Protocol table] in paper yes/no
[Withheld] <item, reason>
[Test-shaped rules] none / removed
[Code] anonymous link / on acceptance / none
```

## Reverify each cycle

- Whether a checklist or code policy appears on the instruction page.
