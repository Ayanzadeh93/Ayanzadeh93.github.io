# PODC skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a distributed-computing theory result: a model, an algorithm, or a lower bound. A systems paper that builds a service belongs at SOSP or OSDI.

Call: https://www.podc.org/

Stored length: No PODC page limit is stored. Open the current call. Do not reuse a number from PODC's sibling venues. Template and anonymity are whatever the current PODC call names. Sibling conferences in this list are DISC, PODC's theory siblings, or SOSP.

| Skill | What it does |
|---|---|
| [podc-topic-selection](skills/podc-topic-selection/) | Use when deciding whether a paper belongs at PODC rather than DISC, PODC's theory siblings, or SOSP. Tests the claim against what PODC reviews. Does not audit the PDF or write a response. |
| [podc-workflow](skills/podc-workflow/) | Use when ordering a PODC paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [podc-writing-style](skills/podc-writing-style/) | Use when revising sentences for a PODC reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [podc-related-work](skills/podc-related-work/) | Use when writing PODC related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [podc-experiments](skills/podc-experiments/) | Use when choosing the evidence for one PODC claim. Does not fill the submission form or write the response. |
| [podc-reproducibility](skills/podc-reproducibility/) | Use when recording the proof, split, or command behind a PODC result. Marks anything not yet done as planned. Does not invent a number. |
| [podc-supplementary](skills/podc-supplementary/) | Use when splitting a PODC paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [podc-artifact](skills/podc-artifact/) | Use when preparing a PODC review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [podc-submission](skills/podc-submission/) | Use when auditing a PODC PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [podc-review-process](skills/podc-review-process/) | Use when reading PODC reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [podc-author-response](skills/podc-author-response/) | Use when PODC has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [podc-camera-ready](skills/podc-camera-ready/) | Use after acceptance at PODC to restore names and apply only the edits the response promised. Does not add a result. |
| [podc-oral](skills/podc-oral/) | Use when cutting an accepted PODC paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [podc-poster](skills/podc-poster/) | Use when PODC assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/podc/skills/* ~/.claude/skills/
cp -R packs/podc/skills/* ~/.agents/skills/
cp -R packs/podc/skills/* ~/.gemini/config/skills/
```
