# SIGMETRICS skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a performance-evaluation result: a measurement, a queueing model, or a methodology. A systems paper that reports one speedup belongs at the systems venue if the model is not the claim.

Call: https://www.sigmetrics.org/

Stored length: No SIGMETRICS page limit is stored. Open the current call. Do not reuse a number from SIGMETRICS's sibling venues. Template and anonymity are whatever the current SIGMETRICS call names. Sibling conferences in this list are Performance, IMC, or NSDI.

| Skill | What it does |
|---|---|
| [sigmetrics-topic-selection](skills/sigmetrics-topic-selection/) | Use when deciding whether a paper belongs at SIGMETRICS rather than Performance, IMC, or NSDI. Tests the claim against what SIGMETRICS reviews. Does not audit the PDF or write a response. |
| [sigmetrics-workflow](skills/sigmetrics-workflow/) | Use when ordering a SIGMETRICS paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [sigmetrics-writing-style](skills/sigmetrics-writing-style/) | Use when revising sentences for a SIGMETRICS reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [sigmetrics-related-work](skills/sigmetrics-related-work/) | Use when writing SIGMETRICS related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [sigmetrics-experiments](skills/sigmetrics-experiments/) | Use when choosing the evidence for one SIGMETRICS claim. Does not fill the submission form or write the response. |
| [sigmetrics-reproducibility](skills/sigmetrics-reproducibility/) | Use when recording the proof, split, or command behind a SIGMETRICS result. Marks anything not yet done as planned. Does not invent a number. |
| [sigmetrics-supplementary](skills/sigmetrics-supplementary/) | Use when splitting a SIGMETRICS paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [sigmetrics-artifact](skills/sigmetrics-artifact/) | Use when preparing a SIGMETRICS review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [sigmetrics-submission](skills/sigmetrics-submission/) | Use when auditing a SIGMETRICS PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [sigmetrics-review-process](skills/sigmetrics-review-process/) | Use when reading SIGMETRICS reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [sigmetrics-author-response](skills/sigmetrics-author-response/) | Use when SIGMETRICS has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [sigmetrics-camera-ready](skills/sigmetrics-camera-ready/) | Use after acceptance at SIGMETRICS to restore names and apply only the edits the response promised. Does not add a result. |
| [sigmetrics-oral](skills/sigmetrics-oral/) | Use when cutting an accepted SIGMETRICS paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [sigmetrics-poster](skills/sigmetrics-poster/) | Use when SIGMETRICS assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/sigmetrics/skills/* ~/.claude/skills/
cp -R packs/sigmetrics/skills/* ~/.agents/skills/
cp -R packs/sigmetrics/skills/* ~/.gemini/config/skills/
```
