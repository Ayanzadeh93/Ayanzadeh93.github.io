# SODA skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a discrete-algorithms result. A machine-learning empirical paper belongs at an ML venue. SODA proceedings have used SIAM format. Confirm the current call. No page cap is stored.

Call: https://www.siam.org/

Stored length: No SODA page limit is stored. Open the current call. Do not reuse a number from SODA's sibling venues. Template and anonymity are whatever the current SODA call names. Sibling conferences in this list are STOC, FOCS, or ICALP.

| Skill | What it does |
|---|---|
| [soda-topic-selection](skills/soda-topic-selection/) | Use when deciding whether a paper belongs at SODA rather than STOC, FOCS, or ICALP. Tests the claim against what SODA reviews. Does not audit the PDF or write a response. |
| [soda-workflow](skills/soda-workflow/) | Use when ordering a SODA paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [soda-writing-style](skills/soda-writing-style/) | Use when revising sentences for a SODA reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [soda-related-work](skills/soda-related-work/) | Use when writing SODA related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [soda-experiments](skills/soda-experiments/) | Use when choosing the evidence for one SODA claim. Does not fill the submission form or write the response. |
| [soda-reproducibility](skills/soda-reproducibility/) | Use when recording the proof, split, or command behind a SODA result. Marks anything not yet done as planned. Does not invent a number. |
| [soda-supplementary](skills/soda-supplementary/) | Use when splitting a SODA paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [soda-artifact](skills/soda-artifact/) | Use when preparing a SODA review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [soda-submission](skills/soda-submission/) | Use when auditing a SODA PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [soda-review-process](skills/soda-review-process/) | Use when reading SODA reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [soda-author-response](skills/soda-author-response/) | Use when SODA has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [soda-camera-ready](skills/soda-camera-ready/) | Use after acceptance at SODA to restore names and apply only the edits the response promised. Does not add a result. |
| [soda-oral](skills/soda-oral/) | Use when cutting an accepted SODA paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [soda-poster](skills/soda-poster/) | Use when SODA assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/soda/skills/* ~/.claude/skills/
cp -R packs/soda/skills/* ~/.agents/skills/
cp -R packs/soda/skills/* ~/.gemini/config/skills/
```
