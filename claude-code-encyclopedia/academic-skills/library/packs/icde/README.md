# ICDE skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a data-engineering result: a system, a query method, or a study of data at scale. A machine-learning paper that uses a table as one benchmark belongs at an ML venue.

Call: https://www.computer.org/

Stored length: No ICDE page limit is stored. Open the current call. Do not reuse a number from ICDE's sibling venues. Template and anonymity are whatever the current ICDE call names. Sibling conferences in this list are SIGMOD, VLDB, or ICDE's industry track.

| Skill | What it does |
|---|---|
| [icde-topic-selection](skills/icde-topic-selection/) | Use when deciding whether a paper belongs at ICDE rather than SIGMOD, VLDB, or ICDE's industry track. Tests the claim against what ICDE reviews. Does not audit the PDF or write a response. |
| [icde-workflow](skills/icde-workflow/) | Use when ordering an ICDE paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [icde-writing-style](skills/icde-writing-style/) | Use when revising sentences for an ICDE reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [icde-related-work](skills/icde-related-work/) | Use when writing ICDE related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [icde-experiments](skills/icde-experiments/) | Use when choosing the evidence for one ICDE claim. Does not fill the submission form or write the response. |
| [icde-reproducibility](skills/icde-reproducibility/) | Use when recording the proof, split, or command behind an ICDE result. Marks anything not yet done as planned. Does not invent a number. |
| [icde-supplementary](skills/icde-supplementary/) | Use when splitting an ICDE paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [icde-artifact](skills/icde-artifact/) | Use when preparing an ICDE review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [icde-submission](skills/icde-submission/) | Use when auditing an ICDE PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [icde-review-process](skills/icde-review-process/) | Use when reading ICDE reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [icde-author-response](skills/icde-author-response/) | Use when ICDE has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [icde-camera-ready](skills/icde-camera-ready/) | Use after acceptance at ICDE to restore names and apply only the edits the response promised. Does not add a result. |
| [icde-oral](skills/icde-oral/) | Use when cutting an accepted ICDE paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [icde-poster](skills/icde-poster/) | Use when ICDE assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/icde/skills/* ~/.claude/skills/
cp -R packs/icde/skills/* ~/.agents/skills/
cp -R packs/icde/skills/* ~/.gemini/config/skills/
```
