# PETS skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about PETS

A journal, PoPETs, with four issues a year, and an interactive revision led by one editor for up to four months. The first page must state the relevance to real-world privacy applications. A quick review can reject on scope. The 2027 template with sections on ethics, open science, and AI use is mandatory. A rebuttal is 250 words for each review. No fees.

Call: https://petsymposium.org/cfp27.php

Stored length: 12 pages of main body at submission, 13 during a revision and in the final version. Mandatory sections, acknowledgements, bibliography, and marked appendices are excluded. Read on 2026-11-30 from the 2027 call.

| Skill | What it does |
|---|---|
| [pets-topic-selection](skills/pets-topic-selection/) | Use when deciding whether privacy work fits PoPETs scope as refined for 2027, choosing article or SoK, and picking one of four issues. Guards against quick rejection. Does not write. |
| [pets-workflow](skills/pets-workflow/) | Use when planning a PoPETs paper over its quarterly issues: ethics, submission, early rejection, rebuttal week, interactive revision with early and final deadlines, artifact, talk. Does not draft. |
| [pets-writing-style](skills/pets-writing-style/) | Use when writing a PoPETs introduction and body for non-specialists: harm, threat model, guarantee in plain words, claims about populations, and limits. Places mandatory sections. Does not format. |
| [pets-related-work](skills/pets-related-work/) | Use when comparing PoPETs work by threat model, guarantee, and deployment, citing own work in third person, and carrying prior reviews from any venue. Protects against invented references. Does not evaluate. |
| [pets-experiments](skills/pets-experiments/) | Use when designing PoPETs evaluation: privacy-relevant data, adaptive adversaries, base rates, differential privacy accounting, user studies, and cost in a real application. Does not approve ethics. |
| [pets-reproducibility](skills/pets-reproducibility/) | Use when keeping PoPETs experiments repeatable and minimal in personal data, with logs of AI use, seeds, privacy accounting, and consent, through up to four months of revision. Does not release. |
| [pets-supplementary](skills/pets-supplementary/) | Use when fitting a PoPETs paper into 12 main-body pages of the 2027 template, ordering the three mandatory sections, and deciding what appendices may hold. Does not alter layout. |
| [pets-artifact](skills/pets-artifact/) | Use when preparing a PoPETs artifact for Available, Functional, and Reproduced with ARTIFACT-APPENDIX.md, an iterative review, and material that could harm people. Does not set policy. |
| [pets-submission](skills/pets-submission/) | Use when auditing a PoPETs PDF and form against desk review: template, 12 pages, three sections, double-blind traces, prior reviews, four per author, first-page statement. Does not edit. |
| [pets-review-process](skills/pets-review-process/) | Use when reading PoPETs quick rejects, early rejects, reviews, meta-reviews, and the revise decision with its editor. Plans schedule and eligibility. Does not write rebuttals. |
| [pets-author-response](skills/pets-author-response/) | Use when writing PoPETs rebuttals of 250 words for each review, summaries of changes, and notes to the revision editor. Corrects, answers, concedes. Does not promise new studies. |
| [pets-camera-ready](skills/pets-camera-ready/) | Use after PoPETs acceptance: main.tex in the 2027 template under TeX Live 2026, acknowledgements with funding, metadata.json, licence, ZIP. Keeps 13 pages. Does not change results. |
| [pets-oral](skills/pets-oral/) | Use when preparing a PETS talk in Delft, live or recorded, for a mixed audience of engineers, social scientists, and advocates. Shows who learns what. Does not assume a length. |
| [pets-poster](skills/pets-poster/) | Use when showing PoPETs work as a poster, demo, or HotPETs talk to a privacy community. Makes the remaining leak visible and protects participants. Does not invent a poster call. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/pets/skills/* ~/.claude/skills/
cp -R packs/pets/skills/* ~/.agents/skills/
cp -R packs/pets/skills/* ~/.gemini/config/skills/
```
