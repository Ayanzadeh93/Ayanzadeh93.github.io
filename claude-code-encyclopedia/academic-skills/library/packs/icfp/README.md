# ICFP skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ICFP

Three categories with different criteria, among them the Functional Pearl, which is rejected if readers get bored. Proof scripts for mechanized results have to be uploaded with the paper or may not be shown later. An AI Use section is required when tools made code, proofs, or data, and it counts. A senior author registers as reserve reviewer. Conditional acceptance is followed by a revision with cover letter and diff.

Call: https://icfp27.sigplan.org/track/icfp-2027-icfp-papers

Stored length: 25 pages for papers and pearls and 12 for Experience Reports, excluding bibliography and a marked appendix. Final versions get two more. Read on 2026-11-30 from the 2027 call.

| Skill | What it does |
|---|---|
| [icfp-topic-selection](skills/icfp-topic-selection/) | Use when choosing among ICFP paper, Functional Pearl, and Experience Report for functional programming work, or sending it elsewhere. Tests relevance and the category's promise. Does not draft. |
| [icfp-workflow](skills/icfp-workflow/) | Use when planning an ICFP paper: one deadline, TPMS registration, proofs frozen with the paper, four response days, revision with letter and diff, camera-ready. Does not write. |
| [icfp-writing-style](skills/icfp-writing-style/) | Use when writing ICFP papers, pearls, or experience reports: derive, do not announce; types first; compiled listings; honest evidence; accessible to a broad audience. Does not typeset. |
| [icfp-related-work](skills/icfp-related-work/) | Use when situating ICFP work by laws, types, and expressiveness, crediting folklore and pearls, handling own work under full double-blind. Does not prove. |
| [icfp-experiments](skills/icfp-experiments/) | Use when choosing ICFP evidence: proofs, laws tested, benchmarks of lazy and collected languages, ports, classroom data, and anecdotes made solid. Follows the SIGPLAN guidelines. Does not mechanize. |
| [icfp-reproducibility](skills/icfp-reproducibility/) | Use when keeping literate sources, proofs, benchmarks, and AI logs of an ICFP paper consistent so that listings compile and the revision diff is clean. Does not package. |
| [icfp-supplementary](skills/icfp-supplementary/) | Use when deciding what an ICFP paper keeps within 25 or 12 pages, what goes to the marked appendix, and what to upload as anonymous supplement, including mandatory proof scripts. Does not prove. |
| [icfp-artifact](skills/icfp-artifact/) | Use when preparing ICFP artifact evaluation after conditional acceptance: proofs, languages, and libraries that others can extend. Avoids stating rules 2027 has not published. Does not change the paper. |
| [icfp-submission](skills/icfp-submission/) | Use when auditing an ICFP PDF and HotCRP entry: category mark, 25 or 12 pages, acmsmall with numeric citations, AI Use, scripts, reserve reviewer, double-blind. Does not edit. |
| [icfp-review-process](skills/icfp-review-process/) | Use when ICFP reviews, a conditional acceptance with mandatory revisions, or a rejection arrive. Reads by category and plans the second stage. Does not write the response. |
| [icfp-author-response](skills/icfp-author-response/) | Use when writing the ICFP response of 19 to 22 April or the mandatory cover letter for the revision. Uses programs and steps, presents no new proofs of claimed results. Does not extend. |
| [icfp-camera-ready](skills/icfp-camera-ready/) | Use after final ICFP acceptance: PACMPL version at 27 or 14 pages, names, AI Use kept, seals, axioms, open access, and SIGPLAN funding. Does not extend results. |
| [icfp-oral](skills/icfp-oral/) | Use when preparing an ICFP talk in Nijmegen: a type, a pause, a surprise; pearls derived live; experience reports possibly shorter. Does not assume a slot. |
| [icfp-poster](skills/icfp-poster/) | Use when showing ICFP work as a poster, at co-located workshops, or in a student competition if one is called. Gives visitors a hole to fill. Does not invent rules. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/icfp/skills/* ~/.claude/skills/
cp -R packs/icfp/skills/* ~/.agents/skills/
cp -R packs/icfp/skills/* ~/.gemini/config/skills/
```
