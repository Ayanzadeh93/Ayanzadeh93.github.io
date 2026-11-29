# MobiCom skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a mobile-computing result: a device, a wireless system, or a measurement on real phones. A cloud-only system belongs at a cloud or OS venue.

Call: https://www.sigmobile.org/mobicom/

Stored length: No MobiCom page limit is stored. Open the current call. Do not reuse a number from MobiCom's sibling venues. Template and anonymity are whatever the current MobiCom call names. Sibling conferences in this list are MobiSys, INFOCOM, or SenSys.

| Skill | What it does |
|---|---|
| [mobicom-topic-selection](skills/mobicom-topic-selection/) | Use when deciding whether a paper belongs at MobiCom rather than MobiSys, INFOCOM, or SenSys. Tests the claim against what MobiCom reviews. Does not audit the PDF or write a response. |
| [mobicom-workflow](skills/mobicom-workflow/) | Use when ordering a MobiCom paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [mobicom-writing-style](skills/mobicom-writing-style/) | Use when revising sentences for a MobiCom reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [mobicom-related-work](skills/mobicom-related-work/) | Use when writing MobiCom related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [mobicom-experiments](skills/mobicom-experiments/) | Use when choosing the evidence for one MobiCom claim. Does not fill the submission form or write the response. |
| [mobicom-reproducibility](skills/mobicom-reproducibility/) | Use when recording the proof, split, or command behind a MobiCom result. Marks anything not yet done as planned. Does not invent a number. |
| [mobicom-supplementary](skills/mobicom-supplementary/) | Use when splitting a MobiCom paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [mobicom-artifact](skills/mobicom-artifact/) | Use when preparing a MobiCom review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [mobicom-submission](skills/mobicom-submission/) | Use when auditing a MobiCom PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [mobicom-review-process](skills/mobicom-review-process/) | Use when reading MobiCom reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [mobicom-author-response](skills/mobicom-author-response/) | Use when MobiCom has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [mobicom-camera-ready](skills/mobicom-camera-ready/) | Use after acceptance at MobiCom to restore names and apply only the edits the response promised. Does not add a result. |
| [mobicom-oral](skills/mobicom-oral/) | Use when cutting an accepted MobiCom paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [mobicom-poster](skills/mobicom-poster/) | Use when MobiCom assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/mobicom/skills/* ~/.claude/skills/
cp -R packs/mobicom/skills/* ~/.agents/skills/
cp -R packs/mobicom/skills/* ~/.gemini/config/skills/
```
