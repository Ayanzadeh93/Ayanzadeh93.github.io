# CCC skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about CCC

Not anonymous, every submission is posted publicly, and authors certify that they completely understand it. An AI statement in every paper, a 25 to 30 minute video within a week, at most three papers per author, and possible interviews. Only the first 10 pages must be read, while proofs of all central claims must be included.

Call: https://computationalcomplexity.org/Archive/2027/cfp.html

Stored length: No limit. The merits must be presented within the first 10 pages. Single column, 11-point font or larger, 1-inch margins or larger. Read on 2026-11-30 from the 2027 call.

| Skill | What it does |
|---|---|
| [ccc-topic-selection](skills/ccc-topic-selection/) | Use when deciding whether a complexity result belongs at CCC, how to state its contribution to the study of power under limited resources, and where else it could go. Does not draft. |
| [ccc-workflow](skills/ccc-workflow/) | Use when planning a CCC submission with certification by all authors, public posting, a talk video one week later, possible interviews, and the LIPIcs version. Does not write proofs. |
| [ccc-writing-style](skills/ccc-writing-style/) | Use when writing the first ten pages of a CCC paper: importance, prior work, and key ideas at the level of a talk, with exact statements and honest difficulty. Does not check proofs. |
| [ccc-related-work](skills/ccc-related-work/) | Use when presenting prior bounds, techniques, and concurrent results at CCC with exact parameters and correct attribution, checked by people. Does not survey. |
| [ccc-experiments](skills/ccc-experiments/) | Use when testing complexity claims before submission: small cases, randomized refutation, quantifier games, formal checks, and cross-reading. Evidence of correctness rather than plots. Does not prove. |
| [ccc-reproducibility](skills/ccc-reproducibility/) | Use when keeping theorem versions, parameter tables, proofs' dependency graph, computer checks, and the AI log for a CCC paper through interviews and journal version. Does not publish. |
| [ccc-supplementary](skills/ccc-supplementary/) | Use when dividing a CCC submission into ten pages that must be read and an unlimited rest with all proofs, AI statement, and figures, in the required format. Does not write. |
| [ccc-artifact](skills/ccc-artifact/) | Use when a CCC paper comes with code, computer-checked lemmas, formal proofs, or only the public submission and its video. Makes them citable. No evaluation exists. Does not prove. |
| [ccc-submission](skills/ccc-submission/) | Use when auditing a CCC submission: authors on the front page, ten pages, 11 point, proofs, AI statement, certification, three-paper cap, video plan, chair mail. Does not edit. |
| [ccc-review-process](skills/ccc-review-process/) | Use when thinking about how a CCC committee reads ten pages and a video, when an interview is requested, or when a decision arrives. Does not write replies. |
| [ccc-author-response](skills/ccc-author-response/) | Use when answering a CCC interview request, a question from the chair, or an error report, and in the optional note at submission. No rebuttal is announced. Does not rewrite proofs. |
| [ccc-camera-ready](skills/ccc-camera-ready/) | Use after CCC acceptance: the LIPIcs version due 30 May, proofs in or linked, AI statement, CC BY, author list, student and journal invitations. Does not extend. |
| [ccc-oral](skills/ccc-oral/) | Use when preparing the CCC talk of 15 to 45 minutes, allotted by the committee, for complexity theorists in Seattle. Proves the smallest case and shows the obstacle. Does not shorten the paper. |
| [ccc-poster](skills/ccc-poster/) | Use when explaining a CCC result on a poster or board at the conference or a school, if one is organized. Lets a reader finish the smallest case. Does not invent a session. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/ccc/skills/* ~/.claude/skills/
cp -R packs/ccc/skills/* ~/.agents/skills/
cp -R packs/ccc/skills/* ~/.gemini/config/skills/
```
