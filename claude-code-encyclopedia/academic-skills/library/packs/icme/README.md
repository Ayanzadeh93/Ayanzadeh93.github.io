# ICME skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ICME

Six US Letter pages hold everything, references included. Review is double-blind and the author block reads "Anonymous ICME Submission". A one-page rebuttal on an official template is expected to go to area chairs and not to the original reviewers. Anonymized supplements go in one ZIP of at most 20 MB. An accepted paper needs a non-student registration and an in-person presentation.

Call: https://2027.ieeeicme.org/authors/initial-author-instructions

Stored length: Papers are at most 6 pages including all text, figures and references. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [icme-topic-selection](skills/icme-topic-selection/) | Use when deciding whether multimedia work fits ICME as a six-page paper, a special session paper, a two-page demo, or belongs elsewhere. Tests for a media signal and a cross-media claim. Does not draft. |
| [icme-workflow](skills/icme-workflow/) | Use when planning an ICME submission backwards from the paper deadline through rebuttal, notification, camera-ready and registration. Gives owners and a freeze point. Does not write. |
| [icme-writing-style](skills/icme-writing-style/) | Use when writing or tightening ICME prose for six pages that include references: one claim, one figure that shows the media effect, and numbers a reader can hear or see. Does not format. |
| [icme-related-work](skills/icme-related-work/) | Use when positioning ICME work against prior methods across multimedia, vision, speech, coding and networking within about half a page. Groups by difference. Does not run experiments. |
| [icme-experiments](skills/icme-experiments/) | Use when designing ICME evaluation for multimedia methods: objective metrics, subjective tests, cost, ablations and cross-data checks that fit two pages. Does not report results. |
| [icme-reproducibility](skills/icme-reproducibility/) | Use when recording ICME experiments so numbers can be rebuilt: media preprocessing, codec versions, resampling, splits, seeds and model weights. Does not release anything. |
| [icme-supplementary](skills/icme-supplementary/) | Use when assembling the ICME supplement: anonymized video, audio, appendices and related submissions in one ZIP of at most 20 MB, each referenced from the paper. Does not move core evidence out. |
| [icme-artifact](skills/icme-artifact/) | Use when preparing code, models or demo material around an ICME paper, anonymous during review and public after. Makes one result checkable fast. Does not invent badge rules. |
| [icme-submission](skills/icme-submission/) | Use when auditing an ICME PDF and CMT form before the deadline: 6 pages with references, US Letter, embedded fonts, anonymous author block, abstract match, supplement. Does not edit. |
| [icme-review-process](skills/icme-review-process/) | Use when ICME reviews arrive or when predicting them: double-blind expert review, area chairs, oral or poster outcome. Sorts concerns by whether one page can answer them. Does not write the rebuttal. |
| [icme-author-response](skills/icme-author-response/) | Use when writing the one-page ICME rebuttal on the official template between 26 February and 4 March 2027, aimed at area chairs. Corrects facts without new contributions. Does not revise the paper. |
| [icme-camera-ready](skills/icme-camera-ready/) | Use after ICME acceptance: deanonymize, apply promised edits, keep six pages, pass IEEE requirements, register and meet 10 May 2027. Does not change findings. |
| [icme-oral](skills/icme-oral/) | Use when preparing an ICME oral presentation in Xiamen: media that plays reliably, one comparison people can judge, and a short story. Does not assume a time slot. |
| [icme-poster](skills/icme-poster/) | Use when designing an ICME poster for a multimedia result, with playable examples on a tablet and a two-minute walk-through. Does not state a board size that has not been published. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/icme/skills/* ~/.claude/skills/
cp -R packs/icme/skills/* ~/.agents/skills/
cp -R packs/icme/skills/* ~/.gemini/config/skills/
```
