# ICCAD skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ICCAD

These are the ICCAD 2026 rules, the latest found; the pages read on 2026-12-07 show no 2027 call, so check everything again when it appears. Review is double-blind with a rebuttal in which the paper may not change. Eight pages can be submitted but only six are published free, with up to two more bought per page. The camera-ready must otherwise match the accepted paper, and ACM open access charges fall on the corresponding author's status.

Call: https://iccad.com/2026/authors/call-for-papers

Stored length: Regular papers are up to 8 double-column pages in 9 or 10 point plus one page of references, from the 2026 call; the proceedings include 6 pages plus one of references free of charge. These are last cycle's rules; re-check them against the 2027 call. Read on 2026-12-07 from the 2026 call.

| Skill | What it does |
|---|---|
| [iccad-topic-selection](skills/iccad-topic-selection/) | Use when deciding whether an EDA, chip design or hardware-AI result suits ICCAD, which topic group it sits in, and regular paper against other routes. Based on the 2026 call. Does not write. |
| [iccad-workflow](skills/iccad-workflow/) | Use when scheduling an ICCAD submission around EDA tool runs, abstract and paper deadlines, rebuttal and camera-ready, using the 2026 calendar as a pattern. Does not state 2027 dates. |
| [iccad-writing-style](skills/iccad-writing-style/) | Use when drafting ICCAD prose in eight pages: problem formulation, flow figure, algorithm statement, QoR claims with trade-offs, and third-person self-reference. Does not check page format. |
| [iccad-related-work](skills/iccad-related-work/) | Use when positioning an ICCAD paper against EDA literature and contest-winning tools, matching stage, benchmark and metric, while citing your own work in third person. Does not retrieve papers. |
| [iccad-experiments](skills/iccad-experiments/) | Use when evaluating a CAD method for ICCAD: public benchmarks, technology setup, fair tool settings, QoR trade-off tables, runtime accounting and train-test splits for learned methods. Does not run tools. |
| [iccad-reproducibility](skills/iccad-reproducibility/) | Use when recording EDA tool versions, scripts, seeds, constraints and licensed-library limits so ICCAD tables can be rebuilt after review. Does not publish code. |
| [iccad-supplementary](skills/iccad-supplementary/) | Use when ICCAD material does not fit eight pages: what the 2026 call allows, how to handle code links under double-blind review, and why nothing can be moved later. Does not add attachments. |
| [iccad-artifact](skills/iccad-artifact/) | Use when preparing the open-source release that an ICCAD paper promised: blind during review, public with the camera-ready, usable on open flows. No badge process was described. Does not certify. |
| [iccad-submission](skills/iccad-submission/) | Use when auditing an ICCAD PDF and HotCRP entry against the 2026 rules: 8 pages plus 1 of references, 9 or 10 point, double-blind, embedded fonts, abstract stage. Does not submit. |
| [iccad-review-process](skills/iccad-review-process/) | Use when anticipating or reading ICCAD reviews under double-blind review with a rebuttal, and the questions EDA reviewers raise by topic. Does not predict scores. |
| [iccad-author-response](skills/iccad-author-response/) | Use when writing an ICCAD rebuttal in HotCRP: answer the listed rebuttal questions, point to the submitted paper, no revised manuscript. Does not run new experiments for you. |
| [iccad-camera-ready](skills/iccad-camera-ready/) | Use after ICCAD acceptance: allowed changes only, six free pages plus references, paid extra pages, ACM eRights and open access charge, registration. 2026 rules. Does not pay anything. |
| [iccad-oral](skills/iccad-oral/) | Use when preparing an ICCAD paper presentation for an EDA audience: flow context, one worked circuit, QoR slide with trade-offs, and practical questions. Does not fix the slot length. |
| [iccad-poster](skills/iccad-poster/) | Use when making a poster around ICCAD, chiefly for the ACM Student Research Competition: eligibility, two-page abstract and the two rounds, with 2026 facts. Does not imply a paper poster track. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/iccad/skills/* ~/.claude/skills/
cp -R packs/iccad/skills/* ~/.agents/skills/
cp -R packs/iccad/skills/* ~/.gemini/config/skills/
```
