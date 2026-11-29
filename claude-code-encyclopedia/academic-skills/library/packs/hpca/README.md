# HPCA skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a computer-architecture result: a structure, a method, or a measurement of a machine. A design-automation flow belongs at DAC. A cross-layer language and OS result may belong at ASPLOS if the architecture is not the claim.

Call: https://conf.researchr.org/track/hpca-2027/hpca-2027-main-conference

Stored length: HPCA 2027 main-track page: papers are at most 11 pages of single-spaced two-column text, not including references. US Letter. Body 10pt Times. Leading at least 12pt. No page limit on references, and references must list every author. Do not write et al. The 2026 camera-ready instructions were a different year and allowed a different published length. Do not use that length as the 2027 submission cap. Camera-ready for 2027 was marked TBA on the page used here.

| Skill | What it does |
|---|---|
| [hpca-topic-selection](skills/hpca-topic-selection/) | Use when deciding whether a paper belongs at HPCA rather than ISCA, MICRO, or ASPLOS. Tests the claim against what HPCA reviews. Does not audit the PDF or write a response. |
| [hpca-workflow](skills/hpca-workflow/) | Use when ordering an HPCA paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [hpca-writing-style](skills/hpca-writing-style/) | Use when revising sentences for an HPCA reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [hpca-related-work](skills/hpca-related-work/) | Use when writing HPCA related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [hpca-experiments](skills/hpca-experiments/) | Use when choosing the evidence for one HPCA claim. Does not fill the submission form or write the response. |
| [hpca-reproducibility](skills/hpca-reproducibility/) | Use when recording the proof, split, or command behind an HPCA result. Marks anything not yet done as planned. Does not invent a number. |
| [hpca-supplementary](skills/hpca-supplementary/) | Use when splitting an HPCA paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [hpca-artifact](skills/hpca-artifact/) | Use when preparing an HPCA review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [hpca-submission](skills/hpca-submission/) | Use when auditing an HPCA PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [hpca-review-process](skills/hpca-review-process/) | Use when reading HPCA reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [hpca-author-response](skills/hpca-author-response/) | Use when HPCA has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [hpca-camera-ready](skills/hpca-camera-ready/) | Use after acceptance at HPCA to restore names and apply only the edits the response promised. Does not add a result. |
| [hpca-oral](skills/hpca-oral/) | Use when cutting an accepted HPCA paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [hpca-poster](skills/hpca-poster/) | Use when HPCA assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/hpca/skills/* ~/.claude/skills/
cp -R packs/hpca/skills/* ~/.agents/skills/
cp -R packs/hpca/skills/* ~/.gemini/config/skills/
```
