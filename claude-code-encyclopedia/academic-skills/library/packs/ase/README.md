# ASE skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as automation of software engineering: analysis, design, testing, or maintenance. A general machine-learning paper that uses a code corpus as one dataset belongs at an ML venue. A requirements essay with no automation belongs at RE.

Call: https://conf.researchr.org/track/ase-2026/ase-2026-submission-instructions-and-policies

Stored length: ASE 2026 instructions page, camera-ready research papers: 11 pages excluding references, plus 2 pages for the data-availability statement and references. That page does not state the submission cap in the text used here. Open the research-track tab before you count the review PDF. Do not treat 11 as the submission cap.

| Skill | What it does |
|---|---|
| [ase-topic-selection](skills/ase-topic-selection/) | Use when deciding whether a paper belongs at ASE rather than ICSE, FSE, or ISSTA. Tests the claim against what ASE reviews. Does not audit the PDF or write a response. |
| [ase-workflow](skills/ase-workflow/) | Use when ordering an ASE paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [ase-writing-style](skills/ase-writing-style/) | Use when revising sentences for an ASE reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [ase-related-work](skills/ase-related-work/) | Use when writing ASE related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [ase-experiments](skills/ase-experiments/) | Use when choosing the evidence for one ASE claim. Does not fill the submission form or write the response. |
| [ase-reproducibility](skills/ase-reproducibility/) | Use when recording the proof, split, or command behind an ASE result. Marks anything not yet done as planned. Does not invent a number. |
| [ase-supplementary](skills/ase-supplementary/) | Use when splitting an ASE paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [ase-artifact](skills/ase-artifact/) | Use when preparing an ASE review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [ase-submission](skills/ase-submission/) | Use when auditing an ASE PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [ase-review-process](skills/ase-review-process/) | Use when reading ASE reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [ase-author-response](skills/ase-author-response/) | Use when ASE has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [ase-camera-ready](skills/ase-camera-ready/) | Use after acceptance at ASE to restore names and apply only the edits the response promised. Does not add a result. |
| [ase-oral](skills/ase-oral/) | Use when cutting an accepted ASE paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [ase-poster](skills/ase-poster/) | Use when ASE assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/ase/skills/* ~/.claude/skills/
cp -R packs/ase/skills/* ~/.agents/skills/
cp -R packs/ase/skills/* ~/.gemini/config/skills/
```
