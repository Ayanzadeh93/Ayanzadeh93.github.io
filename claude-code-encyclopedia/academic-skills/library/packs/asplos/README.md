# ASPLOS skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a claim that crosses architecture, languages, or operating systems. A microarchitecture-only result belongs at ISCA, MICRO, or HPCA. A compiler-only pass with no system result belongs at PLDI or CGO. A design-automation paper belongs at DAC.

Call: https://www.asplos-conference.org/asplos2026/cfp/

Stored length: ASPLOS 2026 call: full submissions must not exceed 11 pages of single-spaced two-column text on US Letter. The limit includes text, figures, tables, and footnotes. References and appendices are outside it. The paper must stand alone. Accepted papers and major revisions may use 2 more pages. ASPLOS 2027 has its own call. Confirm the year.

| Skill | What it does |
|---|---|
| [asplos-topic-selection](skills/asplos-topic-selection/) | Use when deciding whether a paper belongs at ASPLOS rather than ISCA, OSDI, or PLDI. Tests the claim against what ASPLOS reviews. Does not audit the PDF or write a response. |
| [asplos-workflow](skills/asplos-workflow/) | Use when ordering an ASPLOS paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [asplos-writing-style](skills/asplos-writing-style/) | Use when revising sentences for an ASPLOS reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [asplos-related-work](skills/asplos-related-work/) | Use when writing ASPLOS related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [asplos-experiments](skills/asplos-experiments/) | Use when choosing the evidence for one ASPLOS claim. Does not fill the submission form or write the response. |
| [asplos-reproducibility](skills/asplos-reproducibility/) | Use when recording the proof, split, or command behind an ASPLOS result. Marks anything not yet done as planned. Does not invent a number. |
| [asplos-supplementary](skills/asplos-supplementary/) | Use when splitting an ASPLOS paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [asplos-artifact](skills/asplos-artifact/) | Use when preparing an ASPLOS review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [asplos-submission](skills/asplos-submission/) | Use when auditing an ASPLOS PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [asplos-review-process](skills/asplos-review-process/) | Use when reading ASPLOS reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [asplos-author-response](skills/asplos-author-response/) | Use when ASPLOS has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [asplos-camera-ready](skills/asplos-camera-ready/) | Use after acceptance at ASPLOS to restore names and apply only the edits the response promised. Does not add a result. |
| [asplos-oral](skills/asplos-oral/) | Use when cutting an accepted ASPLOS paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [asplos-poster](skills/asplos-poster/) | Use when ASPLOS assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/asplos/skills/* ~/.claude/skills/
cp -R packs/asplos/skills/* ~/.agents/skills/
cp -R packs/asplos/skills/* ~/.gemini/config/skills/
```
