# ICSE skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as software engineering research. A general machine-learning paper that uses a code corpus as one table belongs at an ML venue. A journal-first or tool-demo track is not the research track.

Call: https://conf.researchr.org/track/icse-2026/icse-2026-research-track

Stored length: ICSE 2026 research track: at most 10 pages of main text, including figures, tables, and appendices. Two more pages may contain only references. Use \documentclass[sigconf,review,anonymous]{acmart}. Accepted papers may take one extra page of main text at camera-ready. Confirm the year. Do not use the FSE limit. Do not use a fake ICSE that is not the IEEE/ACM software engineering conference.

| Skill | What it does |
|---|---|
| [icse-topic-selection](skills/icse-topic-selection/) | Use when deciding whether a paper belongs at ICSE rather than FSE, ASE, or ISSTA. Tests the claim against what ICSE reviews. Does not audit the PDF or write a response. |
| [icse-workflow](skills/icse-workflow/) | Use when ordering an ICSE paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [icse-writing-style](skills/icse-writing-style/) | Use when revising sentences for an ICSE reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [icse-related-work](skills/icse-related-work/) | Use when writing ICSE related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [icse-experiments](skills/icse-experiments/) | Use when choosing the evidence for one ICSE claim. Does not fill the submission form or write the response. |
| [icse-reproducibility](skills/icse-reproducibility/) | Use when recording the proof, split, or command behind an ICSE result. Marks anything not yet done as planned. Does not invent a number. |
| [icse-supplementary](skills/icse-supplementary/) | Use when splitting an ICSE paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [icse-artifact](skills/icse-artifact/) | Use when preparing an ICSE review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [icse-submission](skills/icse-submission/) | Use when auditing an ICSE PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [icse-review-process](skills/icse-review-process/) | Use when reading ICSE reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [icse-author-response](skills/icse-author-response/) | Use when ICSE has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [icse-camera-ready](skills/icse-camera-ready/) | Use after acceptance at ICSE to restore names and apply only the edits the response promised. Does not add a result. |
| [icse-oral](skills/icse-oral/) | Use when cutting an accepted ICSE paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [icse-poster](skills/icse-poster/) | Use when ICSE assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/icse/skills/* ~/.claude/skills/
cp -R packs/icse/skills/* ~/.agents/skills/
cp -R packs/icse/skills/* ~/.gemini/config/skills/
```
