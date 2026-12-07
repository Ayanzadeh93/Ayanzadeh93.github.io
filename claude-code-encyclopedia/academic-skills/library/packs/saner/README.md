# SANER skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about SANER

SANER 2027 meets in Richmond, Virginia, in March, so its submission deadlines had passed when these pages were read; use the rules for the camera-ready now and re-check them for 2028. Review is double-anonymous with an anonymity period that starts a month before the deadline, and project names that identify authors are to be changed. AI or ML papers must meet a stated software evolution test or risk desk rejection. After acceptance the author list is frozen.

Call: https://conf.researchr.org/track/saner-2027/saner-2027-papers

Stored length: Research papers are up to 10 pages, plus 2 additional pages for references only, in IEEE two-column conference format at 10 point. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [saner-topic-selection](skills/saner-topic-selection/) | Use when judging whether work fits SANER's analysis, evolution and reengineering scope, which SANER track suits it, and whether an AI paper passes the scope test. Does not write. |
| [saner-workflow](skills/saner-workflow/) | Use when tracking SANER 2027 deadlines still open in December 2026, or shaping a timetable for a later SANER from this cycle's pattern. Does not predict future dates. |
| [saner-writing-style](skills/saner-writing-style/) | Use when writing SANER prose: making the extracted information and its use concrete, explaining analyses to non-specialists, and stating the evolution problem early. Does not format. |
| [saner-related-work](skills/saner-related-work/) | Use when positioning a SANER paper in analysis, reverse engineering and evolution literature, including follow-ups to your own work under its anonymity rules. Does not retrieve papers. |
| [saner-experiments](skills/saner-experiments/) | Use when evaluating an analysis, reengineering or evolution technique for SANER: ground truth, subject systems, precision and recall, agent runs, user tasks. Does not execute the study. |
| [saner-reproducibility](skills/saner-reproducibility/) | Use when writing SANER's Data Availability section and preparing extractors, datasets and agent logs for double-anonymous review. Does not handle badge evaluation. |
| [saner-supplementary](skills/saner-supplementary/) | Use when deciding what accompanies a SANER paper as additional material and what must remain within the 10 pages. Does not evaluate artifacts. |
| [saner-artifact](skills/saner-artifact/) | Use when preparing a SANER tool or research artifact for release or for the Tool Demo track, given that no 2027 artifact badge track appeared on the pages read. Does not award badges. |
| [saner-submission](skills/saner-submission/) | Use when auditing a SANER PDF against the 2027 rules: 10 plus 2 pages, IEEEtran 10pt conference, double-anonymous, Data Availability section. Useful as a template for the next edition. Does not edit. |
| [saner-review-process](skills/saner-review-process/) | Use when explaining SANER review: PC size per paper, scored criteria, desk-rejection causes, anonymity period, and what happens after the decision. Does not guess scores. |
| [saner-author-response](skills/saner-author-response/) | Use when a SANER author needs to react to reviews: no research rebuttal is listed for 2027, so this handles the camera-ready change record, registered report rebuttal and chair queries. Does not file appeals. |
| [saner-camera-ready](skills/saner-camera-ready/) | Use when finishing an accepted SANER 2027 paper by 8 January 2027: frozen authors, title rules, author registration, de-anonymising, preprint update. Does not process payments. |
| [saner-oral](skills/saner-oral/) | Use when preparing a SANER talk, including remote presentation and Tool Demo hands-on sessions. Does not generate slides. |
| [saner-poster](skills/saner-poster/) | Use when preparing a SANER poster: the two-page extended abstract in the Short Papers and Posters track, or the board for an accepted one. Does not design graphics files. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/saner/skills/* ~/.claude/skills/
cp -R packs/saner/skills/* ~/.agents/skills/
cp -R packs/saner/skills/* ~/.gemini/config/skills/
```
