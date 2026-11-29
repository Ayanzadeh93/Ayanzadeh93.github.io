# DAC skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as automation of hardware or electronic-system design: synthesis, verification, physical design, or a design method. A microarchitecture result belongs at ISCA, MICRO, or HPCA. A verification theory paper with no design flow belongs at CAV if that is the better fit.

Call: https://www.dac.com/

Stored length: No DAC page limit is stored. Open the current author guidelines before you count pages. Do not reuse an ICCAD or DATE cap.

| Skill | What it does |
|---|---|
| [dac-topic-selection](skills/dac-topic-selection/) | Use when deciding whether a paper belongs at DAC rather than ICCAD, DATE, or ISCA. Tests the claim against what DAC reviews. Does not audit the PDF or write a response. |
| [dac-workflow](skills/dac-workflow/) | Use when ordering a DAC paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [dac-writing-style](skills/dac-writing-style/) | Use when revising sentences for a DAC reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [dac-related-work](skills/dac-related-work/) | Use when writing DAC related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [dac-experiments](skills/dac-experiments/) | Use when choosing the evidence for one DAC claim. Does not fill the submission form or write the response. |
| [dac-reproducibility](skills/dac-reproducibility/) | Use when recording the proof, split, or command behind a DAC result. Marks anything not yet done as planned. Does not invent a number. |
| [dac-supplementary](skills/dac-supplementary/) | Use when splitting a DAC paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [dac-artifact](skills/dac-artifact/) | Use when preparing a DAC review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [dac-submission](skills/dac-submission/) | Use when auditing a DAC PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [dac-review-process](skills/dac-review-process/) | Use when reading DAC reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [dac-author-response](skills/dac-author-response/) | Use when DAC has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [dac-camera-ready](skills/dac-camera-ready/) | Use after acceptance at DAC to restore names and apply only the edits the response promised. Does not add a result. |
| [dac-oral](skills/dac-oral/) | Use when cutting an accepted DAC paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [dac-poster](skills/dac-poster/) | Use when DAC assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/dac/skills/* ~/.claude/skills/
cp -R packs/dac/skills/* ~/.agents/skills/
cp -R packs/dac/skills/* ~/.gemini/config/skills/
```
