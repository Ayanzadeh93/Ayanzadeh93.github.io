# CADE skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about CADE

CADE-31 publishes open access in LIPIcs and sits beside FSCD in Nijmegen. Regular papers get 16 pages and short papers, including system descriptions, get 10, both before references. Software or data that matter to a paper must be linked. An appendix is read at the reviewers' discretion and is published only if the whole paper still fits the limit. The call states no anonymity rule.

Call: https://fscd-cade.science.ru.nl/calls/papers-cade

Stored length: Regular papers are up to 16 pages and short papers up to 10 pages in LIPIcs style, excluding references. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [cade-topic-selection](skills/cade-topic-selection/) | Use when deciding whether a deduction result belongs at CADE as a regular or short paper, or fits FSCD, ITP, CAV, SAT or LPAR better. Tests for an inference claim. Does not draft. |
| [cade-workflow](skills/cade-workflow/) | Use when planning a CADE submission from abstract through rebuttal to final version, with proofs and implementation frozen in the right order. Does not write. |
| [cade-writing-style](skills/cade-writing-style/) | Use when writing CADE prose: a running example, precise calculus presentation, statements before proofs, and claims about tools tied to measurements. Does not format. |
| [cade-related-work](skills/cade-related-work/) | Use when positioning a CADE contribution against calculi, procedures and systems going back decades, naming the exact fragment and guarantee each has. Does not prove anything. |
| [cade-experiments](skills/cade-experiments/) | Use when evaluating a prover or decision procedure for CADE: standard problem libraries, fixed limits, strategy fairness, uniquely solved problems and ablations. Does not write results. |
| [cade-reproducibility](skills/cade-reproducibility/) | Use when recording prover versions, strategies, problem lists, limits and proof outputs so CADE tables can be regenerated. Does not publish. |
| [cade-supplementary](skills/cade-supplementary/) | Use when deciding what goes in a CADE appendix: overflow proofs, extra tables and encodings, while the 16 or 10 page body stays self-contained. Does not move claims out. |
| [cade-artifact](skills/cade-artifact/) | Use when preparing the software or data link a CADE paper must give when they matter to its results: buildable, versioned, with a short check. Does not claim badges. |
| [cade-submission](skills/cade-submission/) | Use when auditing a CADE PDF and EasyChair entry: LIPIcs style, 16 or 10 pages before references, software link, AI disclosure, abstract first. Does not edit. |
| [cade-review-process](skills/cade-review-process/) | Use when CADE reviews arrive or to rehearse them against the call's criteria: relevance, significance, originality, correctness, readability. Does not write the rebuttal. |
| [cade-author-response](skills/cade-author-response/) | Use when writing the CADE rebuttal in late April: settle correctness questions first, quote definitions, give counterexample analysis, promise bounded edits. Does not rewrite the paper. |
| [cade-camera-ready](skills/cade-camera-ready/) | Use after CADE acceptance: LIPIcs final version by 31 May 2027, appendix rule, author agreement, AI disclosure, metadata and archived software. Does not add new theorems. |
| [cade-oral](skills/cade-oral/) | Use when preparing a CADE talk: one derivation done live on slides, the guarantee stated precisely, and system results with losses. Does not assume a slot length. |
| [cade-poster](skills/cade-poster/) | Use when presenting CADE work as a poster or system demonstration, for example at a co-located workshop, with a try-it-yourself problem. Does not invent a poster track. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/cade/skills/* ~/.claude/skills/
cp -R packs/cade/skills/* ~/.agents/skills/
cp -R packs/cade/skills/* ~/.gemini/config/skills/
```
