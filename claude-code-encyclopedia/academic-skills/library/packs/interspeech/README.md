# Interspeech skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about Interspeech

Interspeech 2027 runs a 4 page regular track and an 8 page long track, and the same work may not go to both. A section titled Generative AI Use Disclosure is mandatory before the references, and leaving it out means desk rejection. An author may be first author on at most two submissions, and a qualified co-author must review for the conference. The author list is frozen at the submission deadline. A new ISCA archiving policy applies to papers submitted on or after 24 November 2026.

Call: https://interspeech2027.org/calls/call_for_papers/

Stored length: Regular papers are up to 4 pages plus 2 pages for references and acknowledgments, and long papers are up to 8 pages plus 2. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [interspeech-topic-selection](skills/interspeech-topic-selection/) | Use when deciding whether a speech result suits Interspeech 2027, and whether it should be a regular paper, a long paper, a Show and Tell demo, or go to ICASSP, ACL or a journal. Does not write the paper. |
| [interspeech-workflow](skills/interspeech-workflow/) | Use when scheduling work toward the Interspeech 2027 deadlines of 9 February, 16 February, the April rebuttal and 9 June camera-ready, including reviewer duty and first-author limits. Does not draft text. |
| [interspeech-writing-style](skills/interspeech-writing-style/) | Use when writing or tightening an Interspeech paper in four or eight pages: abstract, claim wording, figure choices, speech terminology and what to cut. Does not check format compliance or run experiments. |
| [interspeech-related-work](skills/interspeech-related-work/) | Use when building the references of an Interspeech paper: peer-reviewed preference, ISCA Archive DOIs, bib file checks, self-citation under double-blind. Does not summarise a literature for you. |
| [interspeech-experiments](skills/interspeech-experiments/) | Use when designing or auditing Interspeech experiments: splits, baselines, metrics for ASR, TTS, speaker and health tasks, significance tests and listening studies. Does not run training. |
| [interspeech-reproducibility](skills/interspeech-reproducibility/) | Use when making an Interspeech result repeatable: data description, splits, configurations, compute, versions and ethics notes inside a tight page limit. Does not package code for release. |
| [interspeech-supplementary](skills/interspeech-supplementary/) | Use when preparing anonymised Interspeech supplementary files such as audio samples, split lists or extra tables, knowing they are review-only. Does not move core evidence out of the paper. |
| [interspeech-artifact](skills/interspeech-artifact/) | Use when planning code, model, data or demo release around an Interspeech paper, including anonymity during review and licence choices afterwards. Does not submit to an artifact evaluation, as none was found. |
| [interspeech-submission](skills/interspeech-submission/) | Use when auditing the final Interspeech PDF, bib file and CMT entry: page limits, disclosure section, anonymity, paper kit and author list. Does not edit the paper for you. |
| [interspeech-review-process](skills/interspeech-review-process/) | Use when explaining or anticipating Interspeech review: double-blind rules, criteria per track, desk rejection, reviewer duty and ethics checks. Does not predict acceptance. |
| [interspeech-author-response](skills/interspeech-author-response/) | Use when drafting an Interspeech rebuttal during 13 to 20 April 2027: triage concerns, answer with evidence, stay anonymous, avoid promises the camera-ready cannot hold. Does not submit it. |
| [interspeech-camera-ready](skills/interspeech-camera-ready/) | Use when producing the accepted Interspeech version by 9 June 2027: de-anonymising, acknowledgements, reviewer-duty name, registration coverage, licence and preprint updates. Does not register anyone. |
| [interspeech-oral](skills/interspeech-oral/) | Use when preparing an Interspeech oral talk or planning for presentation duty, audio playback, travel to São Paulo and the no-show policy. Does not make slide files. |
| [interspeech-poster](skills/interspeech-poster/) | Use when designing an Interspeech poster or a Show and Tell demonstration: layout, audio at a noisy board, demo paper and video requirements. Does not print. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/interspeech/skills/* ~/.claude/skills/
cp -R packs/interspeech/skills/* ~/.agents/skills/
cp -R packs/interspeech/skills/* ~/.gemini/config/skills/
```
