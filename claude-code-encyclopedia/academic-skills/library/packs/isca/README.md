# ISCA skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a computer-architecture result. A design-automation paper belongs at DAC. A paper whose claim is the operating system belongs at SOSP or OSDI unless the architecture is the contribution.

Call: https://iscaconf.org/isca2026/submit/guidelines.php

Stored length: ISCA 2026 submission guidelines: a maximum of 11 pages of single-spaced two-column text, not including references. References are unlimited and must list every author. No et al. in the reference list. Other than references, all materials, including any appendix, must fit in the 11 pages. US Letter. The page gives the margins, 10pt Times body, and 12pt leading. Use the ISCA IEEE template. Confirm the year.

| Skill | What it does |
|---|---|
| [isca-topic-selection](skills/isca-topic-selection/) | Use when deciding whether a paper belongs at ISCA rather than MICRO, HPCA, or ASPLOS. Tests the claim against what ISCA reviews. Does not audit the PDF or write a response. |
| [isca-workflow](skills/isca-workflow/) | Use when ordering an ISCA paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [isca-writing-style](skills/isca-writing-style/) | Use when revising sentences for an ISCA reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [isca-related-work](skills/isca-related-work/) | Use when writing ISCA related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [isca-experiments](skills/isca-experiments/) | Use when choosing the evidence for one ISCA claim. Does not fill the submission form or write the response. |
| [isca-reproducibility](skills/isca-reproducibility/) | Use when recording the proof, split, or command behind an ISCA result. Marks anything not yet done as planned. Does not invent a number. |
| [isca-supplementary](skills/isca-supplementary/) | Use when splitting an ISCA paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [isca-artifact](skills/isca-artifact/) | Use when preparing an ISCA review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [isca-submission](skills/isca-submission/) | Use when auditing an ISCA PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [isca-review-process](skills/isca-review-process/) | Use when reading ISCA reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [isca-author-response](skills/isca-author-response/) | Use when ISCA has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [isca-camera-ready](skills/isca-camera-ready/) | Use after acceptance at ISCA to restore names and apply only the edits the response promised. Does not add a result. |
| [isca-oral](skills/isca-oral/) | Use when cutting an accepted ISCA paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [isca-poster](skills/isca-poster/) | Use when ISCA assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/isca/skills/* ~/.claude/skills/
cp -R packs/isca/skills/* ~/.agents/skills/
cp -R packs/isca/skills/* ~/.gemini/config/skills/
```
