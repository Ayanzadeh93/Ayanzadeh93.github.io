# PerCom skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a pervasive or ubiquitous computing result. A phone-app study with no sensing or systems claim may belong at CHI. A user study needs the shared study-ethics skill.

Call: https://www.percom.org/

Stored length: No PerCom page limit is stored. Open the current call. Do not reuse a number from PerCom's sibling venues. Template and anonymity are whatever the current PerCom call names. Sibling conferences in this list are MobiCom, UbiComp, or CHI.

| Skill | What it does |
|---|---|
| [percom-topic-selection](skills/percom-topic-selection/) | Use when deciding whether a paper belongs at PerCom rather than MobiCom, UbiComp, or CHI. Tests the claim against what PerCom reviews. Does not audit the PDF or write a response. |
| [percom-workflow](skills/percom-workflow/) | Use when ordering a PerCom paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [percom-writing-style](skills/percom-writing-style/) | Use when revising sentences for a PerCom reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [percom-related-work](skills/percom-related-work/) | Use when writing PerCom related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [percom-experiments](skills/percom-experiments/) | Use when choosing the evidence for one PerCom claim. Does not fill the submission form or write the response. |
| [percom-reproducibility](skills/percom-reproducibility/) | Use when recording the proof, split, or command behind a PerCom result. Marks anything not yet done as planned. Does not invent a number. |
| [percom-supplementary](skills/percom-supplementary/) | Use when splitting a PerCom paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [percom-artifact](skills/percom-artifact/) | Use when preparing a PerCom review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [percom-submission](skills/percom-submission/) | Use when auditing a PerCom PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [percom-review-process](skills/percom-review-process/) | Use when reading PerCom reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [percom-author-response](skills/percom-author-response/) | Use when PerCom has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [percom-camera-ready](skills/percom-camera-ready/) | Use after acceptance at PerCom to restore names and apply only the edits the response promised. Does not add a result. |
| [percom-oral](skills/percom-oral/) | Use when cutting an accepted PerCom paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [percom-poster](skills/percom-poster/) | Use when PerCom assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/percom/skills/* ~/.claude/skills/
cp -R packs/percom/skills/* ~/.agents/skills/
cp -R packs/percom/skills/* ~/.gemini/config/skills/
```
