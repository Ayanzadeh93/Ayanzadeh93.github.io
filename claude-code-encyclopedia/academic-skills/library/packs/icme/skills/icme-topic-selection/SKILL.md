---
name: icme-topic-selection
description: Use when deciding whether multimedia work fits ICME as a six-page paper, a special session paper, a two-page demo, or belongs elsewhere. Tests for a media signal and a cross-media claim. Does not draft.
---

# ICME topic selection

ICME 2027 runs 13 to 17 July 2027 in Xiamen and is sponsored by four IEEE societies: Circuits and Systems, Communications, Computer, and Signal Processing. That mix is the fit test. Reviewers come from coding and networking as much as from vision and learning.

Call: https://2027.ieeeicme.org/authors/call-for-papers

## The fit test

Answer each in one sentence.

1. Which media signal does the method touch: image, video, audio, speech, 3D, haptic, text tied to another modality, or a stream with timing?
2. What breaks if that signal is replaced by a generic feature vector? If nothing breaks, the paper is machine learning and ICME reviewers will say so.
3. Which listed topic would you choose as the one primary subject area? The call lists, among others, immersive media, image and video processing, multimedia analysis and generation, communications and mobility, quality assessment, security and forensics, and speech and audio.

## Size of idea

| You have | Send it as |
|---|---|
| One method, one clear gain, ablations that fit in half a page | Regular paper |
| Work matching an accepted special session | Same paper, session chosen as primary area. Same review and criteria |
| A system people should try, little new method | Demonstration paper, 2 pages |
| A method needing ten pages of derivation to be believed | A journal, or cut to the one result and put proofs in the supplement |
| An entry to a challenge | The challenge's own call and limits |

## Compare venues honestly

ACM Multimedia leans to larger systems of ideas and longer papers. ICIP and ICASSP are closer to signal processing and shorter. CVPR wants the vision claim to stand without audio or timing. If your best result is a network measurement, a systems venue may judge it better. Say which of these you rejected and why.

## Three borderline cases

**A text-to-image sampler.** Only images and prompts, no timing, no delivery. It fits if the claim is about generation of media and the evaluation includes human judgement. It fits better at a vision venue if the contribution is the sampling mathematics.

**A bitrate ladder predictor.** Strong fit: it connects content analysis with delivery cost, which two of the sponsoring societies care about. Show end-to-end quality at a given bandwidth, not just prediction error.

**An audio-visual deepfake detector.** Strong fit under security and forensics, if it uses the relation between the streams. A detector that scores frames alone and averages is a vision paper with an audio file attached.

## Questions to ask the author

- What would a listener or viewer notice if your method were switched off?
- Which dataset would an expert in this signal expect, and do you have access to it?
- Can the idea and its main ablation be explained in two pages? If not, six will be tight.
- Is there a special session whose scope matches exactly? Read its description, not only its title.

## Output

```text
[ICME fit] strong / possible / wrong venue
[Signal] <which, and what breaks without it>
[Form] regular / special session <name> / demo
[Primary area] <one>
[Alternative] <venue, one reason>
```

## Reverify each cycle

- Topic list, special sessions, demo length.
