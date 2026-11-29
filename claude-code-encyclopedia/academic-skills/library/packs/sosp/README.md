# SOSP skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as an operating-systems result. OSDI's stored cap is 12 pages plus references for the 2027 call. Do not copy it onto SOSP. Open the SOSP call.

Call: https://sigops.org/

Stored length: No SOSP page limit is stored. Open the current call. Do not reuse a number from SOSP's sibling venues. Template and anonymity are whatever the current SOSP call names. Sibling conferences in this list are OSDI, ASPLOS, or EuroSys.

| Skill | What it does |
|---|---|
| [sosp-topic-selection](skills/sosp-topic-selection/) | Use when deciding whether a paper belongs at SOSP rather than OSDI, ASPLOS, or EuroSys. Tests the claim against what SOSP reviews. Does not audit the PDF or write a response. |
| [sosp-workflow](skills/sosp-workflow/) | Use when ordering a SOSP paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [sosp-writing-style](skills/sosp-writing-style/) | Use when revising sentences for a SOSP reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [sosp-related-work](skills/sosp-related-work/) | Use when writing SOSP related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [sosp-experiments](skills/sosp-experiments/) | Use when choosing the evidence for one SOSP claim. Does not fill the submission form or write the response. |
| [sosp-reproducibility](skills/sosp-reproducibility/) | Use when recording the proof, split, or command behind a SOSP result. Marks anything not yet done as planned. Does not invent a number. |
| [sosp-supplementary](skills/sosp-supplementary/) | Use when splitting a SOSP paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [sosp-artifact](skills/sosp-artifact/) | Use when preparing a SOSP review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [sosp-submission](skills/sosp-submission/) | Use when auditing a SOSP PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [sosp-review-process](skills/sosp-review-process/) | Use when reading SOSP reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [sosp-author-response](skills/sosp-author-response/) | Use when SOSP has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [sosp-camera-ready](skills/sosp-camera-ready/) | Use after acceptance at SOSP to restore names and apply only the edits the response promised. Does not add a result. |
| [sosp-oral](skills/sosp-oral/) | Use when cutting an accepted SOSP paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [sosp-poster](skills/sosp-poster/) | Use when SOSP assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/sosp/skills/* ~/.claude/skills/
cp -R packs/sosp/skills/* ~/.agents/skills/
cp -R packs/sosp/skills/* ~/.gemini/config/skills/
```
