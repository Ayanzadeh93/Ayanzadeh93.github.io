# Eurocrypt skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a cryptographic result: a definition, a construction, a proof, or an attack on a construction. Eurocrypt 2026 says a topic for any IACR area conference is a topic for Eurocrypt. A systems measurement with no cryptographic claim still belongs at a security venue.

Call: https://eurocrypt.iacr.org/2026/callforpapers.php

Stored length: Eurocrypt 2026: submissions are at most 27 pages in Springer LNCS format, including the title page and figures, excluding references. Use \documentclass{llncs} with default margins and fonts. Display page numbers. Supplementary material may follow the main body. Reviewers are not required to read it. The published version is at most 30 pages including references. Confirm the year.

| Skill | What it does |
|---|---|
| [eurocrypt-topic-selection](skills/eurocrypt-topic-selection/) | Use when deciding whether a paper belongs at Eurocrypt rather than CRYPTO, TCC, or CCS. Tests the claim against what Eurocrypt reviews. Does not audit the PDF or write a response. |
| [eurocrypt-workflow](skills/eurocrypt-workflow/) | Use when ordering a Eurocrypt paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [eurocrypt-writing-style](skills/eurocrypt-writing-style/) | Use when revising sentences for a Eurocrypt reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [eurocrypt-related-work](skills/eurocrypt-related-work/) | Use when writing Eurocrypt related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [eurocrypt-experiments](skills/eurocrypt-experiments/) | Use when choosing the evidence for one Eurocrypt claim. Does not fill the submission form or write the response. |
| [eurocrypt-reproducibility](skills/eurocrypt-reproducibility/) | Use when recording the proof, split, or command behind a Eurocrypt result. Marks anything not yet done as planned. Does not invent a number. |
| [eurocrypt-supplementary](skills/eurocrypt-supplementary/) | Use when splitting a Eurocrypt paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [eurocrypt-artifact](skills/eurocrypt-artifact/) | Use when preparing a Eurocrypt review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [eurocrypt-submission](skills/eurocrypt-submission/) | Use when auditing a Eurocrypt PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [eurocrypt-review-process](skills/eurocrypt-review-process/) | Use when reading Eurocrypt reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [eurocrypt-author-response](skills/eurocrypt-author-response/) | Use when Eurocrypt has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [eurocrypt-camera-ready](skills/eurocrypt-camera-ready/) | Use after acceptance at Eurocrypt to restore names and apply only the edits the response promised. Does not add a result. |
| [eurocrypt-oral](skills/eurocrypt-oral/) | Use when cutting an accepted Eurocrypt paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [eurocrypt-poster](skills/eurocrypt-poster/) | Use when Eurocrypt assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/eurocrypt/skills/* ~/.claude/skills/
cp -R packs/eurocrypt/skills/* ~/.agents/skills/
cp -R packs/eurocrypt/skills/* ~/.gemini/config/skills/
```
