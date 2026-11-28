# VLDB skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a database result, and pick the PVLDB category before you format. Regular research and experiment-analysis-benchmark papers are 12 pages excluding references. Scalable data science papers are 8. Vision papers are 6. A paper that is really a SIGMOD submission should not also be in review at PVLDB.

Call: https://vldb.org/pvldb/volumes/19/submission

Stored length: PVLDB volume 19 research track, the page used here: regular research papers and experiment, analysis, and benchmark papers are up to 12 pages excluding references. Scalable data science papers are up to 8. Vision papers are up to 6. Appendices count. Only references may run past the cap, and they are unlimited. Submit in the camera-ready format. Non-regular papers add a category tag to the title, for example [Vision]. From November 2025 an author may submit at most two PVLDB papers in a month. Confirm the volume.

| Skill | What it does |
|---|---|
| [vldb-topic-selection](skills/vldb-topic-selection/) | Use when deciding whether a paper belongs at VLDB rather than SIGMOD, ICDE, or CIDR. Tests the claim against what VLDB reviews. Does not audit the PDF or write a response. |
| [vldb-workflow](skills/vldb-workflow/) | Use when ordering a VLDB paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [vldb-writing-style](skills/vldb-writing-style/) | Use when revising sentences for a VLDB reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [vldb-related-work](skills/vldb-related-work/) | Use when writing VLDB related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [vldb-experiments](skills/vldb-experiments/) | Use when choosing the evidence for one VLDB claim. Does not fill the submission form or write the response. |
| [vldb-reproducibility](skills/vldb-reproducibility/) | Use when recording the proof, split, or command behind a VLDB result. Marks anything not yet done as planned. Does not invent a number. |
| [vldb-supplementary](skills/vldb-supplementary/) | Use when splitting a VLDB paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [vldb-artifact](skills/vldb-artifact/) | Use when preparing a VLDB review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [vldb-submission](skills/vldb-submission/) | Use when auditing a VLDB PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [vldb-review-process](skills/vldb-review-process/) | Use when reading VLDB reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [vldb-author-response](skills/vldb-author-response/) | Use when VLDB has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [vldb-camera-ready](skills/vldb-camera-ready/) | Use after acceptance at VLDB to restore names and apply only the edits the response promised. Does not add a result. |
| [vldb-oral](skills/vldb-oral/) | Use when cutting an accepted VLDB paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [vldb-poster](skills/vldb-poster/) | Use when VLDB assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/vldb/skills/* ~/.claude/skills/
cp -R packs/vldb/skills/* ~/.agents/skills/
cp -R packs/vldb/skills/* ~/.gemini/config/skills/
```
