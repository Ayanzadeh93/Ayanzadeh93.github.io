# SIGMOD skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a data-management result for the SIGMOD research track. A theory paper about a query language may belong at PODS. A warehouse operations story may belong on an industry track if this year has one.

Call: https://2027.sigmod.org/calls_papers_sigmod_research.shtml

Stored length: SIGMOD 2027 research call: at most 12 pages, plus unlimited citation pages, ACM two-column sigconf, US Letter, PDF at most 10 MB. An appendix may be a separate PDF for essential review details such as a proof. Reviewers are not required to read it. It is not published. A long appendix of extra results will be ignored. Camera-ready is 13 pages excluding references, no appendix, then converted to the PACMMOD format. Double-anonymous. ORCID is required for every author at abstract time. Confirm the year.

| Skill | What it does |
|---|---|
| [sigmod-topic-selection](skills/sigmod-topic-selection/) | Use when deciding whether a paper belongs at SIGMOD rather than VLDB, ICDE, or PODS. Tests the claim against what SIGMOD reviews. Does not audit the PDF or write a response. |
| [sigmod-workflow](skills/sigmod-workflow/) | Use when ordering a SIGMOD paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [sigmod-writing-style](skills/sigmod-writing-style/) | Use when revising sentences for a SIGMOD reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [sigmod-related-work](skills/sigmod-related-work/) | Use when writing SIGMOD related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [sigmod-experiments](skills/sigmod-experiments/) | Use when choosing the evidence for one SIGMOD claim. Does not fill the submission form or write the response. |
| [sigmod-reproducibility](skills/sigmod-reproducibility/) | Use when recording the proof, split, or command behind a SIGMOD result. Marks anything not yet done as planned. Does not invent a number. |
| [sigmod-supplementary](skills/sigmod-supplementary/) | Use when splitting a SIGMOD paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [sigmod-artifact](skills/sigmod-artifact/) | Use when preparing a SIGMOD review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [sigmod-submission](skills/sigmod-submission/) | Use when auditing a SIGMOD PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [sigmod-review-process](skills/sigmod-review-process/) | Use when reading SIGMOD reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [sigmod-author-response](skills/sigmod-author-response/) | Use when SIGMOD has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [sigmod-camera-ready](skills/sigmod-camera-ready/) | Use after acceptance at SIGMOD to restore names and apply only the edits the response promised. Does not add a result. |
| [sigmod-oral](skills/sigmod-oral/) | Use when cutting an accepted SIGMOD paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [sigmod-poster](skills/sigmod-poster/) | Use when SIGMOD assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/sigmod/skills/* ~/.claude/skills/
cp -R packs/sigmod/skills/* ~/.agents/skills/
cp -R packs/sigmod/skills/* ~/.gemini/config/skills/
```
