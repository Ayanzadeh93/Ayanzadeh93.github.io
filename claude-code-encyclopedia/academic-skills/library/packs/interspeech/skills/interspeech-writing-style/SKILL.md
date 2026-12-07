---
name: interspeech-writing-style
description: Use when writing or tightening an Interspeech paper in four or eight pages: abstract, claim wording, figure choices, speech terminology and what to cut. Does not check format compliance or run experiments.
---

# Interspeech writing style

## Four pages is an argument, not a report

A regular paper has room for one claim, the evidence for it and one honest limit. Write the claim first, as a sentence a session chair could read aloud. Everything that does not support it moves to a future long version.

A workable budget for four pages, which is advice and not a rule:

| Part | Share |
|---|---|
| Title, abstract, introduction with prior work | 1.1 pages |
| Method | 1.1 pages |
| Data and setup | 0.7 page |
| Results and analysis | 0.9 page |
| Conclusion and limits | 0.2 page |

For a long paper the extra four pages should buy depth: a second language or corpus, an error analysis, a human evaluation. Four extra pages of related work and architecture diagrams will not look like a long paper's contribution.

## What the evaluators score

The call lists novelty, technical correctness, clarity, significance and quality of references for regular papers. For long papers it lists depth of contribution, originality, technical correctness, clarity of presentation, quality of references and potential long-term impact. "Quality of references" appears in both, so a sloppy bibliography costs marks directly.

## Claims in speech language

| Vague | Better |
|---|---|
| Our system is more natural | Listeners preferred it in 61% of paired trials (illustration), interval given |
| Robust to noise | WER on the held-out noise types at 0 to 10 dB SNR |
| Works on low-resource languages | Works on the three languages tested, with the hours of data for each |
| Captures emotion | Predicts annotator majority labels on acted speech |

Say "acted" when the corpus is acted, "read" when it is read, and give the number of speakers beside every claim that generalises over people.

## Terms to get right

Do not mix speaker verification with identification, or speaker-independent with speaker-disjoint splits. Distinguish SI-SDR from SDR, phoneme from phone, pitch from fundamental frequency when it matters. Reviewers from phonetics will stop at these, and one wrong term weakens trust in the whole paper.

## Example rewrite

Draft: "We propose a novel and powerful architecture that significantly boosts performance across the board."

Revised (numbers invented): "Adding a prosody encoder cuts question-detection errors from 14.2% to 11.0% on spontaneous dialogue; it does not help on read speech, where punctuation already predicts intonation."

The revision names the task, the data type, the size of the effect and where it vanishes.

## Figures that earn space

- A spectrogram only if the reader can see the effect at column width, with time and frequency labelled and the region marked.
- One system diagram, readable at 100% zoom.
- A DET or ROC curve when the operating point matters for the claim.
- Replace a bar chart of two values with a sentence.

## Writing with AI tools

The ISCA code of ethics says generative tools may be used for editing and polishing but should not produce a significant part of the manuscript, and the call says papers entirely developed or written by AI are desk rejected. Whatever you used goes into the mandatory disclosure section. Check every sentence an assistant touched for claims you did not measure.

## Output

```text
[Claim] <one sentence>
[Cut list] <items moved out>
[Overclaims] <quote → rewrite>
[Terminology] <fixes>
[Length] <pages used>/<4 or 8>
```

## Reverify each cycle

- Evaluation criteria per track, ethics wording on AI assistance.
