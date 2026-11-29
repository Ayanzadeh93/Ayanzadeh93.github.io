# POPL skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a programming-languages theory result: a semantics, a type system, or a proof. An empirical compiler paper belongs at PLDI.

Call: https://popl26.sigplan.org/

Stored length: No POPL page limit is stored. Open the current call. Do not reuse a number from POPL's sibling venues. Template and anonymity are whatever the current POPL call names. Sibling conferences in this list are PLDI, ICFP, or LICS.

| Skill | What it does |
|---|---|
| [popl-topic-selection](skills/popl-topic-selection/) | Use when deciding whether a paper belongs at POPL rather than PLDI, ICFP, or LICS. Tests the claim against what POPL reviews. Does not audit the PDF or write a response. |
| [popl-workflow](skills/popl-workflow/) | Use when ordering a POPL paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [popl-writing-style](skills/popl-writing-style/) | Use when revising sentences for a POPL reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [popl-related-work](skills/popl-related-work/) | Use when writing POPL related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [popl-experiments](skills/popl-experiments/) | Use when choosing the evidence for one POPL claim. Does not fill the submission form or write the response. |
| [popl-reproducibility](skills/popl-reproducibility/) | Use when recording the proof, split, or command behind a POPL result. Marks anything not yet done as planned. Does not invent a number. |
| [popl-supplementary](skills/popl-supplementary/) | Use when splitting a POPL paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [popl-artifact](skills/popl-artifact/) | Use when preparing a POPL review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [popl-submission](skills/popl-submission/) | Use when auditing a POPL PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [popl-review-process](skills/popl-review-process/) | Use when reading POPL reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [popl-author-response](skills/popl-author-response/) | Use when POPL has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [popl-camera-ready](skills/popl-camera-ready/) | Use after acceptance at POPL to restore names and apply only the edits the response promised. Does not add a result. |
| [popl-oral](skills/popl-oral/) | Use when cutting an accepted POPL paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [popl-poster](skills/popl-poster/) | Use when POPL assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/popl/skills/* ~/.claude/skills/
cp -R packs/popl/skills/* ~/.agents/skills/
cp -R packs/popl/skills/* ~/.gemini/config/skills/
```
