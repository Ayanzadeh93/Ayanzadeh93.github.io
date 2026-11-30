# OOPSLA skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about OOPSLA

OOPSLA is a PACMPL journal issue with two rounds a year, four outcomes, and revisions that return to the same reviewers. A Round 1 rejection closes Round 2. Every paper needs a reserve reviewer or an exemption, each author has a submission limit, and a Data-Availability Statement is part of the first submission.

Call: https://2027.splashcon.org/track/splashoopsla2027

Stored length: 23 pages for a first submission and 25 pages for a revision or the final version, excluding references and the required statements. Read on 2026-11-29 from the OOPSLA 2027 call.

| Skill | What it does |
|---|---|
| [oopsla-topic-selection](skills/oopsla-topic-selection/) | Use when deciding whether a paper belongs at OOPSLA rather than PLDI, POPL, ICFP, ECOOP, or ICSE, and in which of the two rounds. Tests the PL angle, including for LLM papers. Does not audit the PDF or write a response. |
| [oopsla-workflow](skills/oopsla-workflow/) | Use when ordering an OOPSLA paper across its two rounds: claim freeze, reserve reviewer, upload, response, minor or major revision, artifact, and camera-ready. Does not write those files. |
| [oopsla-writing-style](skills/oopsla-writing-style/) | Use when revising sentences for an OOPSLA reviewer. Puts the language problem, the idea, and a running example on the first two pages. Does not count pages or strip the author block. |
| [oopsla-related-work](skills/oopsla-related-work/) | Use when writing OOPSLA related work. Compares by what each system can express, prove, or run, keeps self-citation in the third person, and verifies that every reference exists. Does not anonymize the rest of the paper. |
| [oopsla-experiments](skills/oopsla-experiments/) | Use when choosing the evidence for one OOPSLA claim: proofs, performance, expressiveness, bug finding, or a user study. Does not fill the submission form or write the response. |
| [oopsla-reproducibility](skills/oopsla-reproducibility/) | Use when recording the proof, configuration, or command behind each OOPSLA result, so the Data-Availability Statement and the Results Reproduced badge can be met. Does not invent a number. |
| [oopsla-supplementary](skills/oopsla-supplementary/) | Use when splitting an OOPSLA paper between the 23 pages and material reviewers may skip. Keeps the body self-contained and the supplement anonymous. Does not raise the page cap. |
| [oopsla-artifact](skills/oopsla-artifact/) | Use when writing an OOPSLA Data-Availability Statement or packaging an artifact for evaluation. Covers eligibility by decision, the three badges, packaging, and single-blind evaluation. Does not change the paper's claims. |
| [oopsla-submission](skills/oopsla-submission/) | Use when auditing an OOPSLA PDF and its HotCRP form before upload. Checks the 23-page cap, the acmart options, anonymity, the Data-Availability Statement, the reserve reviewer, author limits, conflicts, and references. Does not write the paper. |
| [oopsla-review-process](skills/oopsla-review-process/) | Use when reading OOPSLA reviews before any rewrite. Explains early rejection, the four outcomes, and what a revision must contain. Separates a factual error from a preference. Does not draft the response. |
| [oopsla-author-response](skills/oopsla-author-response/) | Use when OOPSLA has opened the author response, or when writing the explanation and diff for a minor or major revision. Does not add a new claim or break anonymity. |
| [oopsla-camera-ready](skills/oopsla-camera-ready/) | Use after acceptance at OOPSLA to restore names and prepare the PACMPL version: 25 pages, one page for statements, TAPS, ORCID, rights, and open-access fees. Does not add a result. |
| [oopsla-oral](skills/oopsla-oral/) | Use when cutting an accepted OOPSLA paper into its SPLASH talk. Confirms the slot, plans around one program, and covers the in-person rule. Does not design a poster. |
| [oopsla-poster](skills/oopsla-poster/) | Use when SPLASH offers or assigns a poster for OOPSLA work, or when a student considers the research competition. Confirms that a poster exists and its board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/oopsla/skills/* ~/.claude/skills/
cp -R packs/oopsla/skills/* ~/.agents/skills/
cp -R packs/oopsla/skills/* ~/.gemini/config/skills/
```
