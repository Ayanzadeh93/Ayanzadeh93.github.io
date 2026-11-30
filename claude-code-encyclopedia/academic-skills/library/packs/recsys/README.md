# RecSys skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about RecSys

The rebuttal is 500 characters and may only point out factual errors or misconceptions: anything else disqualifies it. Appendices and acknowledgements count toward the pages. A reproducibility track refuses the original authors, and resource papers carry names. RecSys 2027 meets 23 to 27 August 2027, about five weeks earlier than 2026, and its call was not out when this was read.

Call: https://recsys.acm.org/recsys26/call/

Stored length: 8 content pages for a long paper and 4 for a short or past, present, and future paper, references excluded. Read on 2026-11-29 from the 2026 call.

| Skill | What it does |
|---|---|
| [recsys-topic-selection](skills/recsys-topic-selection/) | Use when choosing a RecSys track for recommendation work: long, short, past-present-future, reproducibility, resource, industry, or notes. Tests the claim against its evaluation. Does not format. |
| [recsys-workflow](skills/recsys-workflow/) | Use when planning a RecSys submission, above all for the earlier 2027 conference with no call yet. Shifts the 2026 calendar, locks authors, and reserves rebuttal days. Does not draft. |
| [recsys-writing-style](skills/recsys-writing-style/) | Use when writing RecSys prose that keeps claims no larger than their evaluation. Covers opening scene, people in the loop, the human-subjects statement, and AI disclosure. Does not cut pages. |
| [recsys-related-work](skills/recsys-related-work/) | Use when writing RecSys comparison and citations, mindful of the field's record on weak baselines. Picks opponents, aligns protocols, and cites anonymously. Does not run them. |
| [recsys-experiments](skills/recsys-experiments/) | Use when designing RecSys offline tests, user studies, A/B tests, simulations, or reproductions. Protects against leakage, untuned baselines, and mismatched claims. Does not write them up. |
| [recsys-reproducibility](skills/recsys-reproducibility/) | Use when keeping a RecSys experiment repeatable: dataset versions, filters, splits, tuning logs, and study materials. Reviewers are asked about replicability. Does not cover the track submission. |
| [recsys-supplementary](skills/recsys-supplementary/) | Use when a RecSys paper is over its pages. Counts what the call counts, including appendices and acknowledgements, and decides what goes to the anonymous repository. Does not build that repository. |
| [recsys-artifact](skills/recsys-artifact/) | Use when preparing code and data for RecSys: an anonymous link in the main track, mandatory artifacts in the reproducibility track, or a public resource paper. Does not design the study. |
| [recsys-submission](skills/recsys-submission/) | Use when auditing a RecSys paper and EasyChair form. Checks content pages, anonymity with named companies, author lock, 3-year conflicts, preprint disclosure, and ethics statement. Does not polish text. |
| [recsys-review-process](skills/recsys-review-process/) | Use when RecSys reviews arrive, before the 500-character rebuttal. Separates factual errors from opinions, because only the former may be answered. Does not write the rebuttal. |
| [recsys-author-response](skills/recsys-author-response/) | Use when writing the RecSys rebuttal of 500 characters. Permits only factual errors and misconceptions, counts characters, and removes anything that would disqualify it. Does not plan revisions. |
| [recsys-camera-ready](skills/recsys-camera-ready/) | Use after RecSys acceptance. Runs the TAPS production steps, registration deadline, video for orals, accessibility, and fees. Does not change results. |
| [recsys-oral](skills/recsys-oral/) | Use when preparing a RecSys talk. Applies the published presenter instructions on advance slides, 16:9, no own laptop, and proxies, and builds around one exposure. Does not make posters. |
| [recsys-poster](skills/recsys-poster/) | Use when presenting a RecSys poster or note. Applies the 2026 instructions on A1 portrait, shared boards, day assignment, and accessibility. Does not cover slides. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/recsys/skills/* ~/.claude/skills/
cp -R packs/recsys/skills/* ~/.agents/skills/
cp -R packs/recsys/skills/* ~/.gemini/config/skills/
```
