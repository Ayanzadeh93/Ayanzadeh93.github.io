# SIGIR skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as an information-retrieval result: a ranking method, a study of search, or a retrieval model. A general LLM paper belongs at an ML venue if retrieval is only one table.

Call: https://sigir.org/

Stored length: No SIGIR page limit is stored. Open the current call. Do not reuse a number from SIGIR's sibling venues. Template and anonymity are whatever the current SIGIR call names. Sibling conferences in this list are WWW, WSDM, or KDD.

| Skill | What it does |
|---|---|
| [sigir-topic-selection](skills/sigir-topic-selection/) | Use when deciding whether a paper belongs at SIGIR rather than WWW, WSDM, or KDD. Tests the claim against what SIGIR reviews. Does not audit the PDF or write a response. |
| [sigir-workflow](skills/sigir-workflow/) | Use when ordering a SIGIR paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [sigir-writing-style](skills/sigir-writing-style/) | Use when revising sentences for a SIGIR reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [sigir-related-work](skills/sigir-related-work/) | Use when writing SIGIR related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [sigir-experiments](skills/sigir-experiments/) | Use when choosing the evidence for one SIGIR claim. Does not fill the submission form or write the response. |
| [sigir-reproducibility](skills/sigir-reproducibility/) | Use when recording the proof, split, or command behind a SIGIR result. Marks anything not yet done as planned. Does not invent a number. |
| [sigir-supplementary](skills/sigir-supplementary/) | Use when splitting a SIGIR paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [sigir-artifact](skills/sigir-artifact/) | Use when preparing a SIGIR review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [sigir-submission](skills/sigir-submission/) | Use when auditing a SIGIR PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [sigir-review-process](skills/sigir-review-process/) | Use when reading SIGIR reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [sigir-author-response](skills/sigir-author-response/) | Use when SIGIR has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [sigir-camera-ready](skills/sigir-camera-ready/) | Use after acceptance at SIGIR to restore names and apply only the edits the response promised. Does not add a result. |
| [sigir-oral](skills/sigir-oral/) | Use when cutting an accepted SIGIR paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [sigir-poster](skills/sigir-poster/) | Use when SIGIR assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/sigir/skills/* ~/.claude/skills/
cp -R packs/sigir/skills/* ~/.agents/skills/
cp -R packs/sigir/skills/* ~/.gemini/config/skills/
```
