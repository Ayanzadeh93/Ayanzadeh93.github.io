# ICDM skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a data-mining result. Do not trust a third-party CFP blog for the page cap. IEEE ICDM has used a triple-blind process in past years. Confirm that on the official year page before you rely on it.

Call: https://www.ieee.org/

Stored length: No ICDM page limit is stored. Open the current call. Do not reuse a number from ICDM's sibling venues. Template and anonymity are whatever the current ICDM call names. Sibling conferences in this list are KDD, SDM, or WWW.

| Skill | What it does |
|---|---|
| [icdm-topic-selection](skills/icdm-topic-selection/) | Use when deciding whether a paper belongs at ICDM rather than KDD, SDM, or WWW. Tests the claim against what ICDM reviews. Does not audit the PDF or write a response. |
| [icdm-workflow](skills/icdm-workflow/) | Use when ordering an ICDM paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [icdm-writing-style](skills/icdm-writing-style/) | Use when revising sentences for an ICDM reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [icdm-related-work](skills/icdm-related-work/) | Use when writing ICDM related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [icdm-experiments](skills/icdm-experiments/) | Use when choosing the evidence for one ICDM claim. Does not fill the submission form or write the response. |
| [icdm-reproducibility](skills/icdm-reproducibility/) | Use when recording the proof, split, or command behind an ICDM result. Marks anything not yet done as planned. Does not invent a number. |
| [icdm-supplementary](skills/icdm-supplementary/) | Use when splitting an ICDM paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [icdm-artifact](skills/icdm-artifact/) | Use when preparing an ICDM review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [icdm-submission](skills/icdm-submission/) | Use when auditing an ICDM PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [icdm-review-process](skills/icdm-review-process/) | Use when reading ICDM reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [icdm-author-response](skills/icdm-author-response/) | Use when ICDM has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [icdm-camera-ready](skills/icdm-camera-ready/) | Use after acceptance at ICDM to restore names and apply only the edits the response promised. Does not add a result. |
| [icdm-oral](skills/icdm-oral/) | Use when cutting an accepted ICDM paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [icdm-poster](skills/icdm-poster/) | Use when ICDM assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/icdm/skills/* ~/.claude/skills/
cp -R packs/icdm/skills/* ~/.agents/skills/
cp -R packs/icdm/skills/* ~/.gemini/config/skills/
```
