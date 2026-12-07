# ISMB skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ISMB

ISMB 2027 is held jointly with ECCB, and its proceedings are an online-only open access issue of the journal Bioinformatics with a publication fee of 1052 US dollars. Review is not double-blind and runs in two rounds, with a revision and response letter for papers that need major changes. A paper that uses code must link a public, documented repository in its abstract by the submission deadline. The ISCB policy forbids drafting paper sections with large language models.

Call: https://www.iscb.org/ismbeccb2027/call-for-submissions/proceedings

Stored length: Proceedings papers cannot exceed 9 pages including figures and references, in the OUP Bioinformatics format for accepted manuscripts. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [ismb-topic-selection](skills/ismb-topic-selection/) | Use when choosing between an ISMB/ECCB 2027 Proceedings paper, an abstract for a talk or poster, or another venue, and picking an area and COSIs. Does not write the submission. |
| [ismb-workflow](skills/ismb-workflow/) | Use when planning an ISMB 2027 paper backwards from 14 January, through the 2 March decision, 18 March revision and the June presentation duties. Does not draft. |
| [ismb-writing-style](skills/ismb-writing-style/) | Use when writing an ISMB Proceedings paper: the five-heading structured abstract, nine page budget, biological claims, and the ISCB limits on language model use. Does not check files. |
| [ismb-related-work](skills/ismb-related-work/) | Use when positioning an ISMB paper against existing tools and literature, citing software, databases and preprints, and building the alphabetical bib file. Does not invent citations. |
| [ismb-experiments](skills/ismb-experiments/) | Use when designing ISMB benchmarks and biological validation: homology-aware splits, simulation versus real data, baselines with tuned parameters, statistics and leakage. Does not run analyses. |
| [ismb-reproducibility](skills/ismb-reproducibility/) | Use when making an ISMB paper meet the code and data rule: public repository linked in the abstract, documented and complete by 14 January, results reproducible. Does not write code. |
| [ismb-supplementary](skills/ismb-supplementary/) | Use when deciding whether an ISMB paper needs a supplement, and preparing the single separate file that OUP publishes as received. Does not move essential methods out of the paper. |
| [ismb-artifact](skills/ismb-artifact/) | Use when releasing the software, models or web resource behind an ISMB paper for others to use after review: licence, versioned archive, maintenance. Does not apply for a badge. |
| [ismb-submission](skills/ismb-submission/) | Use when auditing the final ISMB Proceedings PDF and EasyChair entry before 14 January: 9 pages, structured abstract, code link, areas, bib file and corresponding author. Does not edit. |
| [ismb-review-process](skills/ismb-review-process/) | Use when explaining ISMB Proceedings review: three reviews, area assignment, accept, major changes or reject after round one, and a second round. Does not guess outcomes. |
| [ismb-author-response](skills/ismb-author-response/) | Use when preparing the ISMB major revision and response letter due 18 March 2027, or handling conditions on an accepted paper. Does not fabricate new results. |
| [ismb-camera-ready](skills/ismb-camera-ready/) | Use when an ISMB paper is accepted: OUP ScholarOne upload, publication fee and waiver, authorship and funding freeze, proofs, registration. Does not pay anything. |
| [ismb-oral](skills/ismb-oral/) | Use when preparing an ISMB/ECCB 2027 talk: 20 minutes with discussion, supplied Windows computer and PowerPoint, in-person expectation, waivers and uploads. Does not build slides. |
| [ismb-poster](skills/ismb-poster/) | Use when preparing an ISMB/ECCB 2027 poster: abstract route, display size, session hours, PDF and short video uploads to the virtual platform. Does not print. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/ismb/skills/* ~/.claude/skills/
cp -R packs/ismb/skills/* ~/.agents/skills/
cp -R packs/ismb/skills/* ~/.gemini/config/skills/
```
