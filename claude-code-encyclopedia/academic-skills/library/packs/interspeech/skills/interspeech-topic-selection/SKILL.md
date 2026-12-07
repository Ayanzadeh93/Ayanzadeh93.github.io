---
name: interspeech-topic-selection
description: Use when deciding whether a speech result suits Interspeech 2027, and whether it should be a regular paper, a long paper, a Show and Tell demo, or go to ICASSP, ACL or a journal. Does not write the paper.
---

# Interspeech topic selection

Interspeech is the ISCA conference on the science and technology of spoken language. The 2027 edition meets in São Paulo from 29 August to 2 September 2027, and its theme is "Speech, Society, and Minorities", covering minority, heritage and under-resourced languages and accessibility among other things.

Call: https://interspeech2027.org/calls/call_for_papers/ · Theme: https://interspeech2027.org/theme/

## The speech test

Ask what the paper teaches about speech. "A larger encoder lowers word error rate" teaches little. "The error reduction comes almost entirely from code-switched segments, because the language model stops forcing a single language" teaches something that a phonetician, a recogniser builder and a dialogue designer can each use. Reviewers here include linguists and signal processing people as well as machine learning people, and a paper that could swap audio for any other time series tends to land badly.

## Listed areas

The call names, without claiming the list is complete: speech perception, production and acquisition; spoken language generation; analysis of conversation; translation, retrieval and summarisation of spoken language; speech and audio signal analysis; speech and language processing for health; synthesis; paralinguistics; dialogue and conversational systems; speaker and language identification; resources and evaluation; phonetics, phonology and prosody; automatic recognition; speech, voice and hearing disorders; coding and enhancement; new applications; beyond traditional speech topics; and generative AI for speech and language.

Pick the area by the reviewer you want, not by the model you used. A diffusion vocoder studied for intelligibility in hearing aids reads very differently under synthesis than under hearing disorders.

## Regular, long or demo

| You have | Route | Shape |
|---|---|---|
| One idea, one clean experiment family | Regular | 4 pages plus 2 |
| A study needing several corpora, an analysis section and ablations | Long | 8 pages plus 2 |
| A working system people can try on site | Show and Tell | 2 pages plus a video, due 9 March |
| An idea for a themed block of papers | Special session | Proposals closed 10 November 2026 |

The long track states a targeted acceptance rate below 30%. That is a target set by the organisers for this track, not a measured result, and it signals that a stretched 4 page paper is the wrong thing to send. Long papers also cannot go to special sessions, which take regular papers only.

## Neighbouring venues

| If the contribution is mainly | Also consider |
|---|---|
| Signal processing theory with speech as one testbed | ICASSP |
| Text side language understanding fed by transcripts | ACL, EMNLP or NAACL |
| A complete longitudinal phonetic or clinical study | A journal such as Speech Communication or JASA |
| A narrow community topic such as prosody or synthesis | The matching ISCA workshop |

## Theme fit

The theme page argues that progress in speech AI will rest more on data quality and diversity than on new algorithms. If your work collects, documents or evaluates speech from a community that commercial systems ignore, say so plainly. Do not bolt a theme sentence onto an unrelated English benchmark; reviewers notice.

## Three cases

**Fine-tuning a public recogniser on one under-resourced language.** Fits when you report what transferred and what did not, with speaker-disjoint evaluation. A table of word error rates and nothing else is weak.

**A text-only large language model benchmark with synthetic transcripts.** Elsewhere, unless speech properties such as disfluency, timing or recognition errors drive the finding.

**A pathological speech classifier on 40 speakers.** Possible, if splits are by speaker, confounds like recording room are examined, and claims stay modest. Clinical claims on a small cohort belong in a health area with careful wording.

## Output

```text
[Interspeech fit] strong / possible / elsewhere
[Speech lesson] <one sentence about speech, not about the model>
[Area] <one from the call>
[Route] regular / long / Show and Tell
[Fallback] <venue, why>
```

## Reverify each cycle

- Theme, area list, track limits, and whether the long track continues.
