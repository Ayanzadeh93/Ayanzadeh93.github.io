# ISSTA skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ISSTA

Each author may submit at most 7 papers, new in 2027. Two reviewers read first and two negative scores end it. A major revision is a four-week contract. A Data Availability section is required before the references, at least one reviewer checks the linked data, and title and authors are frozen. References are checked and a confirmed invented one means desk rejection.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers

Stored length: 18 pages in acmsmall for everything including appendices, excluding the Data Availability section and references. Read on 2026-11-30 from the 2027 call.

| Skill | What it does |
|---|---|
| [issta-topic-selection](skills/issta-topic-selection/) | Use when deciding whether testing or analysis work is an ISSTA research paper, experience paper, or replicability study, and choosing one of its areas. Looks at the oracle and the subject. Does not draft. |
| [issta-workflow](skills/issta-workflow/) | Use when planning an ISSTA submission from abstract to camera-ready: two-phase review, response, four-week major revision, and frozen title and authors. Does not write. |
| [issta-writing-style](skills/issta-writing-style/) | Use when writing ISSTA prose around one fault: motivating bug, why tools miss it, idea, what counts as found, and limits. By type, with AI use in methods. Does not trim. |
| [issta-related-work](skills/issta-related-work/) | Use when comparing ISSTA work with tools by oracle, input, and guarantee, re-running them fairly, and verifying every reference, as confirmed fabrication means desk rejection. Does not design experiments. |
| [issta-experiments](skills/issta-experiments/) | Use when designing ISSTA evaluation of fuzzers, analyzers, repair, or LLM-based tools: budgets, repetitions, triage, contamination, statistics, and developers. Does not report. |
| [issta-reproducibility](skills/issta-reproducibility/) | Use when recording tool runs, subjects, triage, model calls, and seeds for an ISSTA study so that a reviewer can check them and a four-week revision can extend them. Does not publish. |
| [issta-supplementary](skills/issta-supplementary/) | Use when fitting an ISSTA paper to 18 acmsmall pages with everything inside, writing the required Data Availability section, and choosing what the supplementary field holds. Does not format. |
| [issta-artifact](skills/issta-artifact/) | Use when preparing ISSTA data for review and, after acceptance, for archive and artifact evaluation. Makes one number reachable in an hour. Does not state badge rules that 2027 has not published. |
| [issta-submission](skills/issta-submission/) | Use when auditing an ISSTA PDF and HotCRP form: 18 pages, acmsmall, Data Availability before references, title marks, frozen metadata, double-anonymous, policy boxes, 7 per author. Does not edit. |
| [issta-review-process](skills/issta-review-process/) | Use when ISSTA early rejects, reviews, or a major revision contract arrive. Reads criteria by type, estimates four weeks, and chooses the next venue. Does not write answers. |
| [issta-author-response](skills/issta-author-response/) | Use when writing the ISSTA response of 22 to 25 March or the letter for a four-week major revision. Answers by criterion with triage and reruns. Does not add a second paper. |
| [issta-camera-ready](skills/issta-camera-ready/) | Use after ISSTA acceptance: PACMSE version with frozen title and authors, real bug links, archived data, AI in methods, charges. Does not change findings. |
| [issta-oral](skills/issta-oral/) | Use when preparing an ISSTA talk in Singapore: one fault shown running, why tools stop, what was found and wrongly found, cost. Does not assume a slot. |
| [issta-poster](skills/issta-poster/) | Use when presenting ISSTA work as poster or tool demonstration, if a track or workshop offers it. Lets visitors judge reports themselves. Does not invent rules. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/issta/skills/* ~/.claude/skills/
cp -R packs/issta/skills/* ~/.agents/skills/
cp -R packs/issta/skills/* ~/.gemini/config/skills/
```
