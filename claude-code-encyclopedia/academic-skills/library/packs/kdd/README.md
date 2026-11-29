# KDD skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a knowledge-discovery or data-mining result for the research track. An applied deployment story may belong on the applied data science track. Do not submit the same paper to both.

Call: https://kdd2026.kdd.org/research-track-call-for-papers/

Stored length: KDD 2026 research track: one PDF, ACM sigconf, anonymous, review. Eight content pages, then references and an optional appendix with no page limit. The first 8 pages must be self-contained. Reviewers are not required to read past them. Camera-ready is 12 pages of which 9 are content, so references and the appendix together are limited to 3 pages in the proceedings. A resubmission adds a one-page change summary as the first page. That page is not part of the 8. A longer summary is a violation. Confirm the year.

| Skill | What it does |
|---|---|
| [kdd-topic-selection](skills/kdd-topic-selection/) | Use when deciding whether a paper belongs at KDD rather than ICDM, WWW, or NeurIPS. Tests the claim against what KDD reviews. Does not audit the PDF or write a response. |
| [kdd-workflow](skills/kdd-workflow/) | Use when ordering a KDD paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [kdd-writing-style](skills/kdd-writing-style/) | Use when revising sentences for a KDD reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [kdd-related-work](skills/kdd-related-work/) | Use when writing KDD related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [kdd-experiments](skills/kdd-experiments/) | Use when choosing the evidence for one KDD claim. Does not fill the submission form or write the response. |
| [kdd-reproducibility](skills/kdd-reproducibility/) | Use when recording the proof, split, or command behind a KDD result. Marks anything not yet done as planned. Does not invent a number. |
| [kdd-supplementary](skills/kdd-supplementary/) | Use when splitting a KDD paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [kdd-artifact](skills/kdd-artifact/) | Use when preparing a KDD review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [kdd-submission](skills/kdd-submission/) | Use when auditing a KDD PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [kdd-review-process](skills/kdd-review-process/) | Use when reading KDD reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [kdd-author-response](skills/kdd-author-response/) | Use when KDD has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [kdd-camera-ready](skills/kdd-camera-ready/) | Use after acceptance at KDD to restore names and apply only the edits the response promised. Does not add a result. |
| [kdd-oral](skills/kdd-oral/) | Use when cutting an accepted KDD paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [kdd-poster](skills/kdd-poster/) | Use when KDD assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/kdd/skills/* ~/.claude/skills/
cp -R packs/kdd/skills/* ~/.agents/skills/
cp -R packs/kdd/skills/* ~/.gemini/config/skills/
```
