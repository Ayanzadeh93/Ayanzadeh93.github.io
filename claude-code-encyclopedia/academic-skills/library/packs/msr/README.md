# MSR skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about MSR

MSR 2027 (Dublin, 26 to 27 April) moved from the ACM format used last year to IEEE. The technical track is double-anonymous with an author response before decisions, a Junior PC reviewer on each paper, a required data availability statement, and explicit desk rejection for nonexistent references, leftover chatbot text and hidden instructions. Data and tool papers list authors, mining challenge papers are anonymous, and registered reports lead to Empirical Software Engineering.

Call: https://2027.msrconf.org/track/msr-2027-technical-papers

Stored length: Full technical papers are up to 10 pages plus 2 pages of references and work-in-progress papers up to 4 plus 1, in IEEEtran conference format; data and tool showcase and mining challenge papers are 4 plus 1, and registered reports 6 plus 1. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [msr-topic-selection](skills/msr-topic-selection/) | Use when judging whether a repository-data study, dataset or tool belongs at MSR and in which of its tracks, or fits ICSE, ICSME, SANER, EMSE or a data venue better. Does not write the paper. |
| [msr-workflow](skills/msr-workflow/) | Use when scheduling work around MSR 2027 dates, including the December author response and the tracks still open, or planning the collection-to-submission pipeline for a later cycle. Does not write text. |
| [msr-writing-style](skills/msr-writing-style/) | Use when drafting an MSR paper so that sampling, filters, measures and claims are readable and correctly scoped. Does not design the analysis or check formatting. |
| [msr-related-work](skills/msr-related-work/) | Use when positioning an MSR submission against prior mining studies, datasets and tools, and checking that every citation exists and says what you claim. Does not fabricate or auto-complete references. |
| [msr-experiments](skills/msr-experiments/) | Use when designing or stress-testing the empirical core of an MSR study: sampling, identity merging, labels, temporal splits, baselines, confounds and statistics. Does not run the mining. |
| [msr-reproducibility](skills/msr-reproducibility/) | Use when writing the MSR data availability statement and assembling a replication package that satisfies the open science policy while staying anonymous. Does not decide legal questions. |
| [msr-supplementary](skills/msr-supplementary/) | Use when sorting MSR material between the page-limited paper and the replication archive, keeping appendices out of the reference pages. Does not build archives. |
| [msr-artifact](skills/msr-artifact/) | Use when preparing a dataset or tool for MSR, especially a Data and Tool Showcase submission with availability, documentation, source code and DOI duties. Does not assume badges. |
| [msr-submission](skills/msr-submission/) | Use when auditing an MSR 2027 PDF and HotCRP form for any paper track: page limits, IEEEtran, anonymity by track, data statement, hidden text and chatbot leftovers. Does not edit the paper. |
| [msr-review-process](skills/msr-review-process/) | Use when predicting or reading MSR reviews: Junior PC involvement, criteria per track, early rejection, response and outcomes including registered report decisions. Does not estimate acceptance rates. |
| [msr-author-response](skills/msr-author-response/) | Use when writing the MSR technical track author response (9 to 13 December 2026) or the registered report response letter due 15 January 2027. Does not run new studies for you. |
| [msr-camera-ready](skills/msr-camera-ready/) | Use when finalising an accepted MSR paper or abstract: deadlines per track, extra page, fixed authors and title, DOI release, copyright form and registration. Does not complete forms. |
| [msr-oral](skills/msr-oral/) | Use when preparing an MSR talk for a technical, showcase, challenge, registered report or industry presentation, with funnels, distributions and a demo of data. Does not set slot lengths. |
| [msr-poster](skills/msr-poster/) | Use when preparing an MSR industry track poster or an optional poster for another track, without assuming a board size. Does not design graphics files. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/msr/skills/* ~/.claude/skills/
cp -R packs/msr/skills/* ~/.agents/skills/
cp -R packs/msr/skills/* ~/.gemini/config/skills/
```
