# SIGGRAPH skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

The contribution is an image, a geometry method, a simulation, or a fabrication result that a graphics reviewer can see. A detection benchmark belongs at a vision conference. A hidden script in the PDF is rejected without review under the 2026 page. Confirm that rule.

Call: https://s2026.siggraph.org/program/technical-papers/

| Skill | What it does |
|---|---|
| [siggraph-topic-selection](skills/siggraph-topic-selection/) | Use when deciding whether SIGGRAPH is the right venue rather than SIGGRAPH Asia, Eurographics, and a vision conference if the claim is recognition rather than an image or a simulation. Stops if the claim belongs somewhere else. |
| [siggraph-workflow](skills/siggraph-workflow/) | Use when ordering a SIGGRAPH paper from a frozen claim to the upload. Does not write the sections. |
| [siggraph-writing-style](skills/siggraph-writing-style/) | Use when revising sentences for a SIGGRAPH reviewer. Does not check the PDF page count. |
| [siggraph-related-work](skills/siggraph-related-work/) | Use when drafting related work for SIGGRAPH. Keeps SIGGRAPH Asia, Eurographics, and a vision conference if the claim is recognition rather than an image or a simulation and third-person self-citation. |
| [siggraph-experiments](skills/siggraph-experiments/) | Use when choosing the evidence for a SIGGRAPH claim. Does not fill the submission form. |
| [siggraph-reproducibility](skills/siggraph-reproducibility/) | Use when recording the split, metric, and command behind a SIGGRAPH result. |
| [siggraph-supplementary](skills/siggraph-supplementary/) | Use when splitting a SIGGRAPH paper from extra material reviewers may skip. |
| [siggraph-artifact](skills/siggraph-artifact/) | Use when preparing an anonymous review artifact and a later public release for SIGGRAPH. |
| [siggraph-submission](skills/siggraph-submission/) | Use when auditing a SIGGRAPH manuscript before upload. Checks the live call, the template, and anonymity. |
| [siggraph-review-process](skills/siggraph-review-process/) | Use when reading SIGGRAPH reviews before any rewrite. Does not draft the response. |
| [siggraph-author-response](skills/siggraph-author-response/) | Use when writing the SIGGRAPH author response or revision. Stays inside the live limit and does not add a new claim. |
| [siggraph-camera-ready](skills/siggraph-camera-ready/) | Use after acceptance at SIGGRAPH to restore names and apply only the edits the response promised. |
| [siggraph-oral](skills/siggraph-oral/) | Use when cutting an accepted SIGGRAPH paper into the assigned talk slot. |
| [siggraph-poster](skills/siggraph-poster/) | Use when laying out a SIGGRAPH poster or demo board. Confirms the format before choosing a size. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/siggraph/skills/* ~/.claude/skills/
cp -R packs/siggraph/skills/* ~/.agents/skills/
cp -R packs/siggraph/skills/* ~/.gemini/config/skills/
```
