---
name: icme-writing-style
description: Use when writing or tightening ICME prose for six pages that include references: one claim, one figure that shows the media effect, and numbers a reader can hear or see. Does not format.
---

# ICME writing style

Six pages with references inside means every paragraph competes with a citation.

## A page budget that works

| Part | Pages |
|---|---|
| Title, abstract, introduction | 1.0 |
| Related work | 0.5 |
| Method | 1.75 |
| Experiments | 2.0 |
| Conclusion | 0.15 |
| References | 0.6 |

## Abstract

The author instructions ask for about 100 to 150 words, and the CMT abstract must match the PDF. Four sentences: the task on a named media type, why current methods fail in a visible or audible way, what you change, and one number against one named baseline.

## First page

Put a figure on page one that shows the failure and the fix on the same input. For video, show frames at the moment of difference with timestamps. For audio, a spectrogram with the region marked, and the files in the supplement.

## Sentences

- Name the metric and its direction where it first appears.
- Replace "high quality" with the score or the rating and the number of raters.
- State cost next to gain: parameters, time per second of media, or bitrate.
- One notation per quantity. Frames, tokens and patches need different letters.

## Things reviewers across four societies miss

A coding reviewer may not know your training trick. A learning reviewer may not know BD-rate or MOS protocols. Define both kinds of term in a half line.

## Cuts, in order

Restated contributions, the paragraph outlining the paper, equations for standard layers, a second architecture figure, then related work sentences that only name a paper.

## Before and after

Weak: "Our method achieves superior perceptual quality and efficiency on various datasets."

Better: "At 0.10 bits per pixel on Kodak, listeners of the demo are not needed: viewers preferred ours to the learned baseline in 71% of 960 pairs, at 1.3 times its decoding time."

The second names the condition, the evidence, the size and the price. The numbers here are an invented illustration of form, so replace every one.

## Method section order

1. Inputs and outputs with their shapes and rates.
2. The failing step of the usual pipeline.
3. Your replacement, with one figure.
4. Training signal: what is supervised and by what.
5. What happens at test time, including anything done only once per video or speaker.

## Captions carry the reading

Many reviewers read figures and captions first. Each caption states what to look at and what it shows: "Row 2: the baseline loses the hand between frames 14 and 18; ours keeps it." A caption that only names the figure is lost space.

## Output

```text
[Claim] <one sentence>
[Figure 1] shows <failure> vs <fix> on <input>
[Pages] <n>/6 with references
[Cut next] <items>
```

## Reverify each cycle

- Page limit, whether references count, abstract length.
