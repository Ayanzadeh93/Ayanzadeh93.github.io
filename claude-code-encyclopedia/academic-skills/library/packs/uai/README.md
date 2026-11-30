# UAI skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about UAI

Review is an open-ended discussion on OpenReview from the release of reviews, with no separate rebuttal document. The 8 pages must contain proofs or proof sketches enough to convince, since reviewers judge mainly on them. One author of each paper agrees to review. Accepted papers are posters with spotlights, in PMLR, and need LaTeX source and a signed licence.

Call: https://auai.org/uai2026/call_for_papers

Stored length: 8 pages for the main part and 9 for the final version, with unlimited references and appendices in the same file. Read on 2026-11-29 from the 2026 call.

| Skill | What it does |
|---|---|
| [uai-topic-selection](skills/uai-topic-selection/) | Use when deciding whether work belongs at UAI. Tests what is uncertain, how it is represented, and what decision or inference changes. Does not format. |
| [uai-workflow](skills/uai-workflow/) | Use when planning a UAI paper through OpenReview accounts, a February deadline, a ten-day discussion, and July files. Includes the duty to review. Does not draft. |
| [uai-writing-style](skills/uai-writing-style/) | Use when writing UAI prose: assumptions as a first-class object, notation in a box, claims matched to evidence, and proof ideas inside eight pages. Does not set style files. |
| [uai-related-work](skills/uai-related-work/) | Use when placing a UAI paper among AI, statistics, econometrics, and decision theory, citing all directly relevant work and staying anonymous. Compares by assumptions. Does not prove anything. |
| [uai-experiments](skills/uai-experiments/) | Use when designing UAI experiments that test claims about uncertainty: known truth, violated assumptions, calibration, decisions, and cost. Does not archive them. |
| [uai-reproducibility](skills/uai-reproducibility/) | Use when keeping UAI proofs, simulations, samplers, and data traceable so that discussion questions can be answered within days. Does not write the supplement. |
| [uai-supplementary](skills/uai-supplementary/) | Use when dividing a UAI paper between 8 pages, unlimited references and appendices in the same PDF, and an optional ZIP. Does not write the proofs. |
| [uai-artifact](skills/uai-artifact/) | Use when preparing UAI code and data: anonymous ZIP in review, public links in the final version. No artifact evaluation is described. Does not verify proofs. |
| [uai-submission](skills/uai-submission/) | Use when auditing a UAI PDF, ZIP, and OpenReview form. Checks 8 pages, style file, appendix on a new page, sizes, anonymity including links, and final author order. Does not change content. |
| [uai-review-process](skills/uai-review-process/) | Use when UAI reviews are released on OpenReview. Reads them by correctness, claims, and assumptions, and plans a ten-day discussion. Does not write posts. |
| [uai-author-response](skills/uai-author-response/) | Use when posting replies in the UAI discussion period. Answers correctness first, posts repaired statements, and keeps a tone that can be public. Does not start new projects. |
| [uai-camera-ready](skills/uai-camera-ready/) | Use after UAI acceptance. Applies the 9-page final version, three required files, the accepted class option, and PMLR licence. Keeps title and authors as submitted. Does not add claims. |
| [uai-oral](skills/uai-oral/) | Use when preparing a UAI spotlight or longer presentation. Draws uncertainty before formulas and says which assumption would break the result. Does not design the poster. |
| [uai-poster](skills/uai-poster/) | Use when making a UAI poster, which every accepted paper has. Applies A0 portrait and lays out the uncertain quantity, the assumptions, and the dial. Does not prepare spotlights. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/uai/skills/* ~/.claude/skills/
cp -R packs/uai/skills/* ~/.agents/skills/
cp -R packs/uai/skills/* ~/.gemini/config/skills/
```
