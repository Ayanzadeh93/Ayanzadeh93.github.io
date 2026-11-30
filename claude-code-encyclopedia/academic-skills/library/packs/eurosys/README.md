# EuroSys skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about EuroSys

Two deadlines a year with a lock on the next cycle after a rejection, at most three submissions per author per cycle, a response that may hold no new data and no promises, and a preprint rule that wants a substantially different title and system name in the submission.

Call: https://2027.eurosys.org/cfp.html

Stored length: 12 pages of technical content, references unlimited, supplementary material in a separate optional file. Read on 2026-11-30 from the 2027 call.

| Skill | What it does |
|---|---|
| [eurosys-topic-selection](skills/eurosys-topic-selection/) | Use when deciding whether systems work is a EuroSys paper, which cycle it can make, and whether it is a system or an experience paper. Tests problem, idea, and proof. Does not format. |
| [eurosys-workflow](skills/eurosys-workflow/) | Use when planning a EuroSys paper across the spring and fall cycles, author response, artifact week, shepherding, and the revise offer. Marks what cannot be moved. Does not draft. |
| [eurosys-writing-style](skills/eurosys-writing-style/) | Use when writing or tightening EuroSys prose so that a systems reader from another area can follow problem, insight, design, and limits. Places AI disclosure. Does not cut to length. |
| [eurosys-related-work](skills/eurosys-related-work/) | Use when positioning a EuroSys paper against systems from several areas, handling your own work, workshop versions, and papers under review. Does not run baselines. |
| [eurosys-experiments](skills/eurosys-experiments/) | Use when designing or auditing a EuroSys evaluation: tuned baselines, mechanism evidence, end-to-end effect, limits, failure, and tail. Does not package artifacts. |
| [eurosys-reproducibility](skills/eurosys-reproducibility/) | Use when setting up run records, machine descriptions, and result lineage for a EuroSys paper, so that a two-day response or a revision can be answered. Does not package the artifact. |
| [eurosys-supplementary](skills/eurosys-supplementary/) | Use when fitting a EuroSys paper into 12 technical pages and deciding what goes to the separate optional file. Keeps the paper self-contained. Does not write content. |
| [eurosys-artifact](skills/eurosys-artifact/) | Use when preparing EuroSys artifact evaluation for Available, Functional, and Reproduced, from packaging to the archive DOI. Follows the three checklists. Does not change results. |
| [eurosys-submission](skills/eurosys-submission/) | Use when auditing a EuroSys PDF and HotCRP entry: 12 pages, block size, 10-point type, anonymity, preprint name, AI disclosure, per-author limit. Does not edit the paper. |
| [eurosys-review-process](skills/eurosys-review-process/) | Use when interpreting EuroSys reviews, a tentative accept, a revise and resubmit offer, or a rejection with its lock. Turns comments into a decision. Does not write the reply. |
| [eurosys-author-response](skills/eurosys-author-response/) | Use when writing the EuroSys response in two days under its limits: factual corrections and answers only, no new data, no promises, about 500 words. Does not run experiments. |
| [eurosys-camera-ready](skills/eurosys-camera-ready/) | Use after a tentative EuroSys accept: shepherding, names restored, AI disclosure kept, artifact badges, ACM open access fees, ORCID. Does not extend the paper. |
| [eurosys-oral](skills/eurosys-oral/) | Use when preparing the EuroSys talk for an audience from many systems areas in Rabat. Builds problem, insight, mechanism, and limits. Does not set time limits the call does not give. |
| [eurosys-poster](skills/eurosys-poster/) | Use when making a poster or a demo table for EuroSys or its workshops, or when a paper's poster is requested. Shows mechanism and limit at a glance. Does not invent a poster track. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/eurosys/skills/* ~/.claude/skills/
cp -R packs/eurosys/skills/* ~/.agents/skills/
cp -R packs/eurosys/skills/* ~/.gemini/config/skills/
```
