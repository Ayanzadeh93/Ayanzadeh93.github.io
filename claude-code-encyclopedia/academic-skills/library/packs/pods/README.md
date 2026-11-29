# PODS skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a database-theory result. SIGMOD is the systems track at the same meeting and has a stored 12-page cap. Do not apply that cap to PODS until the PODS call says so.

Call: https://2027.sigmod.org/

Stored length: No PODS page limit is stored. Open the current call. Do not reuse a number from PODS's sibling venues. Template and anonymity are whatever the current PODS call names. Sibling conferences in this list are SIGMOD, ICDT, or LICS.

| Skill | What it does |
|---|---|
| [pods-topic-selection](skills/pods-topic-selection/) | Use when deciding whether a paper belongs at PODS rather than SIGMOD, ICDT, or LICS. Tests the claim against what PODS reviews. Does not audit the PDF or write a response. |
| [pods-workflow](skills/pods-workflow/) | Use when ordering a PODS paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [pods-writing-style](skills/pods-writing-style/) | Use when revising sentences for a PODS reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [pods-related-work](skills/pods-related-work/) | Use when writing PODS related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [pods-experiments](skills/pods-experiments/) | Use when choosing the evidence for one PODS claim. Does not fill the submission form or write the response. |
| [pods-reproducibility](skills/pods-reproducibility/) | Use when recording the proof, split, or command behind a PODS result. Marks anything not yet done as planned. Does not invent a number. |
| [pods-supplementary](skills/pods-supplementary/) | Use when splitting a PODS paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [pods-artifact](skills/pods-artifact/) | Use when preparing a PODS review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [pods-submission](skills/pods-submission/) | Use when auditing a PODS PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [pods-review-process](skills/pods-review-process/) | Use when reading PODS reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [pods-author-response](skills/pods-author-response/) | Use when PODS has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [pods-camera-ready](skills/pods-camera-ready/) | Use after acceptance at PODS to restore names and apply only the edits the response promised. Does not add a result. |
| [pods-oral](skills/pods-oral/) | Use when cutting an accepted PODS paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [pods-poster](skills/pods-poster/) | Use when PODS assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/pods/skills/* ~/.claude/skills/
cp -R packs/pods/skills/* ~/.agents/skills/
cp -R packs/pods/skills/* ~/.gemini/config/skills/
```
