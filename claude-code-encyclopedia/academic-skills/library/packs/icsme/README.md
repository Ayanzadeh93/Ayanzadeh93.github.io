# ICSME skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ICSME

ICSME 2027 in Toronto takes full research papers only, 10 pages plus 2 for references, under double-anonymous review. On 26 April some papers get an early Accept or Reject and the rest are invited to respond, with scores visible. The title must differ from any preprint of the work and must not be used in public during review. Short material goes to separate tracks with their own limits and anonymity rules.

Call: https://conf.researchr.org/track/icsme-2027/icsme-2027-papers

Stored length: Research papers are up to 10 pages including figures and appendices, plus up to 2 pages that contain only references, in IEEE two-column conference format. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [icsme-topic-selection](skills/icsme-topic-selection/) | Use when deciding whether a study or technique belongs in the ICSME research track, in another ICSME 2027 track, or at ICSE, ASE, SANER, MSR or ICPC. Tests for a maintenance or evolution claim. Does not draft. |
| [icsme-workflow](skills/icsme-workflow/) | Use when scheduling an ICSME 2027 submission backwards from the 19 February abstract and 26 February paper deadlines, including response and camera-ready weeks. Does not write text. |
| [icsme-writing-style](skills/icsme-writing-style/) | Use when drafting or tightening ICSME prose: motivating a maintenance task, stating research questions, answering them visibly, and fitting 10 two-column pages. Does not check format rules. |
| [icsme-related-work](skills/icsme-related-work/) | Use when positioning an ICSME paper against maintenance and evolution literature, including your own prior work under double-anonymous rules. Does not search for you. |
| [icsme-experiments](skills/icsme-experiments/) | Use when designing or auditing the evaluation of an ICSME paper: subject systems, history-aware splits, baselines, manual labelling, statistics, and threats. Does not run experiments. |
| [icsme-reproducibility](skills/icsme-reproducibility/) | Use when making an ICSME study repeatable and choosing among the three data sharing options in the 2027 open science policy. Does not package artifacts for badges. |
| [icsme-supplementary](skills/icsme-supplementary/) | Use when deciding what goes inside the 10 ICSME pages and what may sit in an anonymised external package or upload, given appendices count toward the limit. Does not build badges. |
| [icsme-artifact](skills/icsme-artifact/) | Use when preparing an artifact for ICSME 2027 Artifact Evaluation and its two IEEE badges after acceptance: README, licence, packaging, DOI. Does not cover paper submission. |
| [icsme-submission](skills/icsme-submission/) | Use when auditing the final ICSME PDF and EasyChair entry: 10 pages plus 2 reference pages, IEEEtran conference, double-anonymous, title unlike any preprint. Does not edit. |
| [icsme-review-process](skills/icsme-review-process/) | Use when explaining how ICSME 2027 reviews a research paper, what early Accept, early Reject and Response Recommended mean, and what reviewers weigh. Does not write responses. |
| [icsme-author-response](skills/icsme-author-response/) | Use when answering ICSME 2027 reviews during the 27 to 30 April response period after a Response Recommended notice. Does not invent new results. |
| [icsme-camera-ready](skills/icsme-camera-ready/) | Use when preparing an accepted ICSME paper for the 25 June 2027 camera-ready deadline: de-anonymise, apply promised changes, IEEE copyright, DOI links, registration. Does not give legal advice. |
| [icsme-oral](skills/icsme-oral/) | Use when preparing the ICSME conference presentation of an accepted paper: structure around a real change, demo safety, timing and questions. Does not make slide files. |
| [icsme-poster](skills/icsme-poster/) | Use when preparing an ICSME poster track submission or the poster itself, including condensing a research paper that was not accepted. Does not render artwork. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/icsme/skills/* ~/.claude/skills/
cp -R packs/icsme/skills/* ~/.agents/skills/
cp -R packs/icsme/skills/* ~/.gemini/config/skills/
```
