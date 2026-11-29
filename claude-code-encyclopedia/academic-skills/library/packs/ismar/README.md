# ISMAR skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a mixed-reality or augmented-reality result. A vision-only tracking paper belongs at CVPR if there is no MR system or study. A user study needs the shared study-ethics skill.

Call: https://www.ieeeismar.net/

Stored length: No ISMAR page limit is stored. Open the current call. Do not reuse a number from ISMAR's sibling venues. Template and anonymity are whatever the current ISMAR call names. Sibling conferences in this list are IEEE VR, CHI, or SIGGRAPH.

| Skill | What it does |
|---|---|
| [ismar-topic-selection](skills/ismar-topic-selection/) | Use when deciding whether a paper belongs at ISMAR rather than IEEE VR, CHI, or SIGGRAPH. Tests the claim against what ISMAR reviews. Does not audit the PDF or write a response. |
| [ismar-workflow](skills/ismar-workflow/) | Use when ordering an ISMAR paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [ismar-writing-style](skills/ismar-writing-style/) | Use when revising sentences for an ISMAR reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [ismar-related-work](skills/ismar-related-work/) | Use when writing ISMAR related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [ismar-experiments](skills/ismar-experiments/) | Use when choosing the evidence for one ISMAR claim. Does not fill the submission form or write the response. |
| [ismar-reproducibility](skills/ismar-reproducibility/) | Use when recording the proof, split, or command behind an ISMAR result. Marks anything not yet done as planned. Does not invent a number. |
| [ismar-supplementary](skills/ismar-supplementary/) | Use when splitting an ISMAR paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [ismar-artifact](skills/ismar-artifact/) | Use when preparing an ISMAR review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [ismar-submission](skills/ismar-submission/) | Use when auditing an ISMAR PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [ismar-review-process](skills/ismar-review-process/) | Use when reading ISMAR reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [ismar-author-response](skills/ismar-author-response/) | Use when ISMAR has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [ismar-camera-ready](skills/ismar-camera-ready/) | Use after acceptance at ISMAR to restore names and apply only the edits the response promised. Does not add a result. |
| [ismar-oral](skills/ismar-oral/) | Use when cutting an accepted ISMAR paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [ismar-poster](skills/ismar-poster/) | Use when ISMAR assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/ismar/skills/* ~/.claude/skills/
cp -R packs/ismar/skills/* ~/.agents/skills/
cp -R packs/ismar/skills/* ~/.gemini/config/skills/
```
