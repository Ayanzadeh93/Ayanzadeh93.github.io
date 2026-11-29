# FSE skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as software engineering research: a method, a study, or a result about building or maintaining software. This pack is the ACM conference, not the IACR Fast Software Encryption meeting. A cryptographic primitive belongs at that IACR venue or at Eurocrypt.

Call: https://conf.researchr.org/track/fse-2026/fse-2026-how-to-submit

Stored length: No FSE research-track page limit is stored. The 2026 how-to-submit page says each track has its own limit and its own site, and it points the research track at a separate call. Open that call before you count. Do not reuse the ICSE 10-page cap. Do not use an IACR LNCS template.

| Skill | What it does |
|---|---|
| [fse-topic-selection](skills/fse-topic-selection/) | Use when deciding whether a paper belongs at FSE rather than ICSE, ASE, or ISSTA. Tests the claim against what FSE reviews. Does not audit the PDF or write a response. |
| [fse-workflow](skills/fse-workflow/) | Use when ordering an FSE paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [fse-writing-style](skills/fse-writing-style/) | Use when revising sentences for an FSE reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [fse-related-work](skills/fse-related-work/) | Use when writing FSE related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [fse-experiments](skills/fse-experiments/) | Use when choosing the evidence for one FSE claim. Does not fill the submission form or write the response. |
| [fse-reproducibility](skills/fse-reproducibility/) | Use when recording the proof, split, or command behind an FSE result. Marks anything not yet done as planned. Does not invent a number. |
| [fse-supplementary](skills/fse-supplementary/) | Use when splitting an FSE paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [fse-artifact](skills/fse-artifact/) | Use when preparing an FSE review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [fse-submission](skills/fse-submission/) | Use when auditing an FSE PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [fse-review-process](skills/fse-review-process/) | Use when reading FSE reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [fse-author-response](skills/fse-author-response/) | Use when FSE has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [fse-camera-ready](skills/fse-camera-ready/) | Use after acceptance at FSE to restore names and apply only the edits the response promised. Does not add a result. |
| [fse-oral](skills/fse-oral/) | Use when cutting an accepted FSE paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [fse-poster](skills/fse-poster/) | Use when FSE assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/fse/skills/* ~/.claude/skills/
cp -R packs/fse/skills/* ~/.agents/skills/
cp -R packs/fse/skills/* ~/.gemini/config/skills/
```
