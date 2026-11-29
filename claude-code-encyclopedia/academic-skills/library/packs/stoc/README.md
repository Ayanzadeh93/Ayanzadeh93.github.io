# STOC skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a theory-of-computing result for a broad theory audience. FOCS 2026 has no page limit and a ten-page review window. Do not assume STOC matches it until the STOC call says so.

Call: https://acm-stoc.org/

Stored length: No STOC page limit is stored. Open the current call. Do not reuse a number from STOC's sibling venues. Template and anonymity are whatever the current STOC call names. Sibling conferences in this list are FOCS, SODA, or ICALP.

| Skill | What it does |
|---|---|
| [stoc-topic-selection](skills/stoc-topic-selection/) | Use when deciding whether a paper belongs at STOC rather than FOCS, SODA, or ICALP. Tests the claim against what STOC reviews. Does not audit the PDF or write a response. |
| [stoc-workflow](skills/stoc-workflow/) | Use when ordering a STOC paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [stoc-writing-style](skills/stoc-writing-style/) | Use when revising sentences for a STOC reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [stoc-related-work](skills/stoc-related-work/) | Use when writing STOC related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [stoc-experiments](skills/stoc-experiments/) | Use when choosing the evidence for one STOC claim. Does not fill the submission form or write the response. |
| [stoc-reproducibility](skills/stoc-reproducibility/) | Use when recording the proof, split, or command behind a STOC result. Marks anything not yet done as planned. Does not invent a number. |
| [stoc-supplementary](skills/stoc-supplementary/) | Use when splitting a STOC paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [stoc-artifact](skills/stoc-artifact/) | Use when preparing a STOC review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [stoc-submission](skills/stoc-submission/) | Use when auditing a STOC PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [stoc-review-process](skills/stoc-review-process/) | Use when reading STOC reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [stoc-author-response](skills/stoc-author-response/) | Use when STOC has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [stoc-camera-ready](skills/stoc-camera-ready/) | Use after acceptance at STOC to restore names and apply only the edits the response promised. Does not add a result. |
| [stoc-oral](skills/stoc-oral/) | Use when cutting an accepted STOC paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [stoc-poster](skills/stoc-poster/) | Use when STOC assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/stoc/skills/* ~/.claude/skills/
cp -R packs/stoc/skills/* ~/.agents/skills/
cp -R packs/stoc/skills/* ~/.gemini/config/skills/
```
