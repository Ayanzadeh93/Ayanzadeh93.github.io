# IPDPS skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about IPDPS

IPDPS 2027 reviews in two rounds, so a paper can be accepted, rejected, or invited to revise and resubmit with a cover letter. No supplementary section or appendix is allowed at submission, and accepted papers with computational results then add a mandatory Artifact Description appendix. Each author may be on at most eight submissions. The 2027 submission deadline passed in October 2026, so treat the rules here as the latest published set when planning a later edition.

Call: https://www.ipdps.org/ipdps2027/2027-call-for-papers.html

Stored length: Papers are up to 10 double-column IEEE conference pages on US letter, 10 point, including figures and tables, with no limit for references and no appendices at submission. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [ipdps-topic-selection](skills/ipdps-topic-selection/) | Use when judging whether parallel or distributed computing work suits IPDPS, which of its seven tracks to name, and whether it should instead be a workshop paper. Does not write the paper. |
| [ipdps-workflow](skills/ipdps-workflow/) | Use when planning around IPDPS dates: tracking the 2027 two-round cycle from rebuttal to camera-ready, or preparing early for the next October abstract. Does not predict future dates. |
| [ipdps-writing-style](skills/ipdps-writing-style/) | Use when writing or revising IPDPS prose so the five contribution aspects in the call are visible: motivation, limits of prior work, insights, methodology and own limitations. Does not check format. |
| [ipdps-related-work](skills/ipdps-related-work/) | Use when building the IPDPS comparison with recent published parallel and distributed work, including complete references with all authors and DOI or link. Does not fetch papers. |
| [ipdps-experiments](skills/ipdps-experiments/) | Use when planning IPDPS evaluation: matching the machine model or testbed to the claim, scaling studies, load balance, energy or resilience metrics and sensitivity of conclusions. Does not execute. |
| [ipdps-reproducibility](skills/ipdps-reproducibility/) | Use when keeping the records behind IPDPS results so the post-acceptance Artifact Description appendix can be written, including proprietary or unshareable cases. Does not write the appendix. |
| [ipdps-supplementary](skills/ipdps-supplementary/) | Use when an IPDPS draft overflows ten pages and you are tempted to attach proofs, tables or code: what is not allowed at submission and what may follow acceptance. Does not grant exceptions. |
| [ipdps-artifact](skills/ipdps-artifact/) | Use when packaging IPDPS software or datasets for the AE appendix and the Best Open-Source Contribution award, after acceptance. Does not promise any badge or award. |
| [ipdps-submission](skills/ipdps-submission/) | Use when doing the final IPDPS check on a manuscript and Linklings entry: ten pages, IEEE style, letter paper, no appendix, anonymity, complete references, tracks. Does not submit. |
| [ipdps-review-process](skills/ipdps-review-process/) | Use when interpreting IPDPS two-round decisions: early reject, rebuttal, accept, revise or reject, and what each criterion probes in a parallel computing paper. Does not reply to reviewers. |
| [ipdps-author-response](skills/ipdps-author-response/) | Use when answering IPDPS reviewer questions in the rebuttal or writing the cover letter and change list for a revised submission. Does not alter results or run experiments. |
| [ipdps-camera-ready](skills/ipdps-camera-ready/) | Use after IPDPS acceptance to prepare the IEEE final version with the Artifact Description appendix, de-anonymised text and complete references, plus presentation commitments. Does not file copyright. |
| [ipdps-oral](skills/ipdps-oral/) | Use when preparing an IPDPS conference talk about a parallel or distributed result: model picture, one mechanism, scaling evidence and limits. Does not assume the slot length. |
| [ipdps-poster](skills/ipdps-poster/) | Use when presenting parallel computing work as a poster around IPDPS, such as the joint workshop poster session or a student venue with its own call. Does not invent a main-track poster category. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/ipdps/skills/* ~/.claude/skills/
cp -R packs/ipdps/skills/* ~/.agents/skills/
cp -R packs/ipdps/skills/* ~/.gemini/config/skills/
```
