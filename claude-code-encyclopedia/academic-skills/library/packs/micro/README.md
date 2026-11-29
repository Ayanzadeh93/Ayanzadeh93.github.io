# MICRO skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a microarchitecture result. A design-automation flow belongs at DAC. Do not reuse the ISCA 11-page cap.

Call: https://www.microarch.org/

Stored length: No MICRO page limit is stored. Open the current call. Do not reuse a number from MICRO's sibling venues. Template and anonymity are whatever the current MICRO call names. Sibling conferences in this list are ISCA, HPCA, or ASPLOS.

| Skill | What it does |
|---|---|
| [micro-topic-selection](skills/micro-topic-selection/) | Use when deciding whether a paper belongs at MICRO rather than ISCA, HPCA, or ASPLOS. Tests the claim against what MICRO reviews. Does not audit the PDF or write a response. |
| [micro-workflow](skills/micro-workflow/) | Use when ordering a MICRO paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [micro-writing-style](skills/micro-writing-style/) | Use when revising sentences for a MICRO reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [micro-related-work](skills/micro-related-work/) | Use when writing MICRO related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [micro-experiments](skills/micro-experiments/) | Use when choosing the evidence for one MICRO claim. Does not fill the submission form or write the response. |
| [micro-reproducibility](skills/micro-reproducibility/) | Use when recording the proof, split, or command behind a MICRO result. Marks anything not yet done as planned. Does not invent a number. |
| [micro-supplementary](skills/micro-supplementary/) | Use when splitting a MICRO paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [micro-artifact](skills/micro-artifact/) | Use when preparing a MICRO review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [micro-submission](skills/micro-submission/) | Use when auditing a MICRO PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [micro-review-process](skills/micro-review-process/) | Use when reading MICRO reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [micro-author-response](skills/micro-author-response/) | Use when MICRO has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [micro-camera-ready](skills/micro-camera-ready/) | Use after acceptance at MICRO to restore names and apply only the edits the response promised. Does not add a result. |
| [micro-oral](skills/micro-oral/) | Use when cutting an accepted MICRO paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [micro-poster](skills/micro-poster/) | Use when MICRO assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/micro/skills/* ~/.claude/skills/
cp -R packs/micro/skills/* ~/.agents/skills/
cp -R packs/micro/skills/* ~/.gemini/config/skills/
```
