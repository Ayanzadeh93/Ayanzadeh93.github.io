# MobiSys skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about MobiSys

MobiSys is single-blind again since 2026: names, affiliations, and contacts are required on the manuscript. It has an early reject, a 500-word rebuttal, conditional acceptance with a shepherd who may ask for new results, and a one-page public review printed with each paper. An Emerging Ideas track takes bold work that is not yet validated.

Call: https://www.sigmobile.org/mobisys/2027/call_for_papers/

Stored length: 12 pages of main content including figures and tables, with unlimited appendix and references. Read on 2026-11-29 from the 2027 call.

| Skill | What it does |
|---|---|
| [mobisys-topic-selection](skills/mobisys-topic-selection/) | Use when deciding whether work belongs at MobiSys, and whether it is a full paper, an Emerging Ideas paper, a poster, or a demo. Tests for a working mobile system. Does not prepare files. |
| [mobisys-workflow](skills/mobisys-workflow/) | Use when planning a MobiSys paper from abstract registration through early reject, rebuttal, shepherding, and the conference. Puts hardware, people, and ethics approval first. Does not write text. |
| [mobisys-writing-style](skills/mobisys-writing-style/) | Use when drafting or revising MobiSys prose, for a full paper or an Emerging Ideas paper. Opens with a person and a device, writes with authors visible, and marks generated text. Does not check format. |
| [mobisys-related-work](skills/mobisys-related-work/) | Use when writing MobiSys related work with visible authors. Compares systems by what they require and where they were tested, and handles reports, workshops, and resubmission notes. Does not plan studies. |
| [mobisys-experiments](skills/mobisys-experiments/) | Use when designing MobiSys evaluation on devices, people, places, and energy. Covers leakage across people, thermal effects, and what a short study can claim. Does not record logs. |
| [mobisys-reproducibility](skills/mobisys-reproducibility/) | Use when recording MobiSys data collection, firmware, and device state so results can be defended in five weeks of shepherding. Covers participants' data. Does not package the artifact. |
| [mobisys-supplementary](skills/mobisys-supplementary/) | Use when deciding what belongs in the 12 MobiSys pages and what in the unlimited appendix that reviewers may ignore. Covers videos and earlier-review summaries. Does not write content. |
| [mobisys-artifact](skills/mobisys-artifact/) | Use when preparing a MobiSys artifact or release of code, hardware, models, and human data. Evaluation is optional and follows acceptance. Does not decide claims. |
| [mobisys-submission](skills/mobisys-submission/) | Use when auditing a MobiSys manuscript and HotCRP form. Checks that names ARE present, 12 pages, column and line limits, title prefix, generated text, ethics certification, and typed conflicts. Does not edit prose. |
| [mobisys-review-process](skills/mobisys-review-process/) | Use when MobiSys early rejection, reviews, conditional acceptance, or a public review arrives. Explains each stage and what authors can still change. Does not write the rebuttal. |
| [mobisys-author-response](skills/mobisys-author-response/) | Use when writing the MobiSys rebuttal of at most 500 words. Limits it to facts, answers, and results that directly address reviews. Does not promise what April cannot deliver. |
| [mobisys-camera-ready](skills/mobisys-camera-ready/) | Use after conditional acceptance at MobiSys. Satisfies the shepherd, finishes ethics and rights, and prepares for the public review and registration. Does not introduce unreviewed claims. |
| [mobisys-oral](skills/mobisys-oral/) | Use when preparing a MobiSys talk, pitch video, or Emerging Ideas session. Built around something that moves and may fail on stage. Does not prepare the poster. |
| [mobisys-poster](skills/mobisys-poster/) | Use when submitting or making a MobiSys poster or demo. Applies the published 2027 rules on prefix, two pages, A1 size, and in-person presence. Does not turn a paper into slides. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/mobisys/skills/* ~/.claude/skills/
cp -R packs/mobisys/skills/* ~/.agents/skills/
cp -R packs/mobisys/skills/* ~/.gemini/config/skills/
```
