# ICDAR skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ICDAR

ICDAR 2027 counts everything inside 17 LNCS pages and rejects without review for length, format or anonymity faults. Review is double-blind with an optional author response that may not add new experiments. The author list is final once the paper is in. A separate ICDAR-IJDAR journal track closed its first submission on 15 November 2026. A student registration cannot cover an accepted paper.

Call: https://icdar2027.org/call-for-papers

Stored length: Conference papers are not more than 17 pages in Springer LNCS format, including figures and references. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [icdar-topic-selection](skills/icdar-topic-selection/) | Use when judging whether document work belongs at ICDAR 2027 as a conference paper, journal track item, competition report or elsewhere such as CVPR, ACL or DAS. Does not draft. |
| [icdar-workflow](skills/icdar-workflow/) | Use when planning an ICDAR 2027 submission from the 26 February abstract to the June camera-ready, including annotation, compute, registration and travel. Does not write. |
| [icdar-writing-style](skills/icdar-writing-style/) | Use when writing an ICDAR paper in LNCS single column: using 17 pages well, showing document images, naming scripts and collections, stating claims precisely. Does not count pages. |
| [icdar-related-work](skills/icdar-related-work/) | Use when positioning an ICDAR paper across document analysis, vision and NLP literature, citing datasets and competitions, and self-citing under double-blind. Does not fabricate references. |
| [icdar-experiments](skills/icdar-experiments/) | Use when designing ICDAR evaluations: official splits, CER and WER normalisation, detection and table metrics, writer or template disjoint tests, and foundation model baselines. Does not run them. |
| [icdar-reproducibility](skills/icdar-reproducibility/) | Use when documenting an ICDAR experiment so others can repeat it: data versions, preprocessing, annotation rules, training detail and anonymous code links. Does not release the code. |
| [icdar-supplementary](skills/icdar-supplementary/) | Use when you have material beyond 17 pages for an ICDAR paper and must decide what to cut, link or keep. Does not assume a supplement upload exists. |
| [icdar-artifact](skills/icdar-artifact/) | Use when releasing an ICDAR dataset, model or competition benchmark: rights, annotation format, IAPR TC10 and TC11 archiving, evaluation server. Does not run artifact review. |
| [icdar-submission](skills/icdar-submission/) | Use when auditing the ICDAR 2027 PDF and CMT entry before 5 March: 17 pages all included, LNCS format, anonymity, fixed authors, dual submission. Does not edit the manuscript. |
| [icdar-review-process](skills/icdar-review-process/) | Use when explaining ICDAR review: double-blind, desk rejection, reviews on 20 April, optional author response, decision on 15 May. Does not estimate odds. |
| [icdar-author-response](skills/icdar-author-response/) | Use when writing the optional ICDAR 2027 author response due 27 April: correct factual errors and answer requested information without adding new contributions. Does not invent results. |
| [icdar-camera-ready](skills/icdar-camera-ready/) | Use when preparing the accepted ICDAR paper for the 1 to 5 June window: full registration, Springer Meteor upload folder, licence signature, unchanged authors. Does not upload. |
| [icdar-oral](skills/icdar-oral/) | Use when preparing an ICDAR talk: in-person duty, no-show rules, showing document images legibly on screen, competition and journal track talks. Does not make the deck. |
| [icdar-poster](skills/icdar-poster/) | Use when designing an ICDAR poster for a paper or competition report: size to be confirmed, document crops at readable scale, demo on a tablet. Does not print. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/icdar/skills/* ~/.claude/skills/
cp -R packs/icdar/skills/* ~/.agents/skills/
cp -R packs/icdar/skills/* ~/.gemini/config/skills/
```
