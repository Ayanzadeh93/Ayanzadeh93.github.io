# INFOCOM skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a computer-communications result: a network system, a measurement, or a protocol. A wireless-MAC paper with no network claim may belong at MobiCom or MobiHoc. Confirm the year page.

Call: https://www.ieee-infocom.org/

Stored length: No INFOCOM page limit is stored. Open the current call. Do not reuse a number from INFOCOM's sibling venues. Template and anonymity are whatever the current INFOCOM call names. Sibling conferences in this list are SIGCOMM, MobiCom, or NSDI.

| Skill | What it does |
|---|---|
| [infocom-topic-selection](skills/infocom-topic-selection/) | Use when deciding whether a paper belongs at INFOCOM rather than SIGCOMM, MobiCom, or NSDI. Tests the claim against what INFOCOM reviews. Does not audit the PDF or write a response. |
| [infocom-workflow](skills/infocom-workflow/) | Use when ordering an INFOCOM paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [infocom-writing-style](skills/infocom-writing-style/) | Use when revising sentences for an INFOCOM reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [infocom-related-work](skills/infocom-related-work/) | Use when writing INFOCOM related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [infocom-experiments](skills/infocom-experiments/) | Use when choosing the evidence for one INFOCOM claim. Does not fill the submission form or write the response. |
| [infocom-reproducibility](skills/infocom-reproducibility/) | Use when recording the proof, split, or command behind an INFOCOM result. Marks anything not yet done as planned. Does not invent a number. |
| [infocom-supplementary](skills/infocom-supplementary/) | Use when splitting an INFOCOM paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [infocom-artifact](skills/infocom-artifact/) | Use when preparing an INFOCOM review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [infocom-submission](skills/infocom-submission/) | Use when auditing an INFOCOM PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [infocom-review-process](skills/infocom-review-process/) | Use when reading INFOCOM reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [infocom-author-response](skills/infocom-author-response/) | Use when INFOCOM has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [infocom-camera-ready](skills/infocom-camera-ready/) | Use after acceptance at INFOCOM to restore names and apply only the edits the response promised. Does not add a result. |
| [infocom-oral](skills/infocom-oral/) | Use when cutting an accepted INFOCOM paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [infocom-poster](skills/infocom-poster/) | Use when INFOCOM assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/infocom/skills/* ~/.claude/skills/
cp -R packs/infocom/skills/* ~/.agents/skills/
cp -R packs/infocom/skills/* ~/.gemini/config/skills/
```
