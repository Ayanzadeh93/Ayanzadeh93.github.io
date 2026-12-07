# AISTATS skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about AISTATS

AISTATS 2027 (Montreal, 3 to 6 May 2027) desk rejects any paper without an AI Use Statement, gives every submission a conference-run AI review aimed at factual errors, and has area chairs write a preliminary meta-review that authors see before rebutting. Authorship freezes at the abstract deadline, each author has a submission quota, and each paper nominates a reciprocal reviewer. Papers appear in PMLR. On the read date the submission and discussion phases are over and decisions are due 20 January 2027.

Call: https://virtual.aistats.org/Conferences/2027/CallForPapers

Stored length: Proceedings-track submissions are up to 8 pages of main text, excluding references, the AI Use Statement, the reproducibility checklist and appendices; camera-ready papers get 9. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [aistats-topic-selection](skills/aistats-topic-selection/) | Use when judging whether a result suits AISTATS rather than NeurIPS, ICML, UAI, COLT or a statistics journal, or whether a published journal article can come as a poster. Tests the statistical content. Does not draft the paper. |
| [aistats-workflow](skills/aistats-workflow/) | Use when scheduling an AISTATS project or tracking the 2027 cycle: profiles, abstract freeze, quotas, reviewer duties, rebuttal, decisions and camera-ready. Assigns owners and dates. Does not write sections. |
| [aistats-writing-style](skills/aistats-writing-style/) | Use when writing or editing AISTATS prose: assumptions and theorems that stand alone, notation economy, claims matched to evidence, and trimming padded or machine-sounding text. Does not check the template. |
| [aistats-related-work](skills/aistats-related-work/) | Use when positioning an AISTATS paper across machine learning and statistics literatures, handling anonymous self-citation, citation style, preprints, concurrent work and dual submission. Does not fetch papers. |
| [aistats-experiments](skills/aistats-experiments/) | Use when planning simulations and real-data studies for an AISTATS paper: checking predicted rates, coverage, calibration, baselines, replication counts and uncertainty. Does not execute experiments. |
| [aistats-reproducibility](skills/aistats-reproducibility/) | Use when completing the AISTATS reproducibility checklist and making theory and experiments checkable: assumptions, proofs, seeds, code, data and AI-use records. Does not certify results. |
| [aistats-supplementary](skills/aistats-supplementary/) | Use when organising AISTATS appendices and supplementary files: what may follow the references in the PDF, separate PDF or ZIP uploads, consistency and anonymity. Does not shorten the main text for you. |
| [aistats-artifact](skills/aistats-artifact/) | Use when releasing code, simulation scripts or data linked to an AISTATS paper, either anonymously for review or publicly with the PMLR version. Does not claim evaluation badges. |
| [aistats-submission](skills/aistats-submission/) | Use when auditing an AISTATS PDF and OpenReview entry: 8 main pages, AI Use Statement, anonymity, template untouched, frozen authors, nomination and quotas. Reports blockers. Does not modify the paper. |
| [aistats-review-process](skills/aistats-review-process/) | Use when explaining AISTATS 2027 evaluation: reviewer scores, the AI review, preliminary meta-review, flags and desk rejection, discussion and decisions. Does not forecast an outcome. |
| [aistats-author-response](skills/aistats-author-response/) | Use when drafting an AISTATS rebuttal: 5,000 characters per review, 2,500 for the preliminary meta-review, replies to the AI review, no links. Does not fabricate analyses. |
| [aistats-camera-ready](skills/aistats-camera-ready/) | Use when preparing an accepted AISTATS paper for PMLR: 9 main pages, author-year citations, fixed author set, AI statement, checklist and promised changes. Does not submit files. |
| [aistats-oral](skills/aistats-oral/) | Use when preparing an AISTATS talk for a paper selected from the accepted set: statistical question first, one theorem in words, one honest plot, and likely questions. Does not assume the slot length. |
| [aistats-poster](skills/aistats-poster/) | Use when designing the poster every accepted AISTATS paper presents, including journal-track posters: result sentence, assumptions box, one theory plot, and a spoken tour. Does not assume board dimensions. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/aistats/skills/* ~/.claude/skills/
cp -R packs/aistats/skills/* ~/.agents/skills/
cp -R packs/aistats/skills/* ~/.gemini/config/skills/
```
