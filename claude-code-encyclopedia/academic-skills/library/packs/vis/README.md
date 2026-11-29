# IEEE VIS skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

IEEE VIS full-paper skills. The 2026 cap is 9 content pages plus 2 pages for references, links, figure credits, and acknowledgements. Double-blind is recommended. Single-blind is allowed.

Call: https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines

| Skill | What it does |
|---|---|
| [vis-artifact](skills/vis-artifact/) | Use when preparing an IEEE VIS figure, data, or code artifact. Keeps the review copy in the chosen blind mode and names a license before promising a release. Does not audit the page cap. |
| [vis-author-response](skills/vis-author-response/) | Use when IEEE VIS has opened a response or a revision. Answers challenges to the encoding with evidence already in the paper. Does not add a study or assume a one-page CVPR rebuttal. |
| [vis-camera-ready](skills/vis-camera-ready/) | Use after an IEEE VIS acceptance to produce the VGTC archival file. Restores authors if the review was double-blind, keeps the 9-plus-2 split unless the mail adds pages, and does not add a study. |
| [vis-experiments](skills/vis-experiments/) | Use when choosing IEEE VIS evidence for one encoding claim. Covers the task, who tried it, and the picture that shows the encoding. Does not treat a model score as a visualization result. |
| [vis-oral](skills/vis-oral/) | Use when turning an accepted IEEE VIS paper into a talk. Shows the encoding and the task inside the assigned slot, and describes the picture out loud. Does not design a poster. |
| [vis-poster](skills/vis-poster/) | Use when IEEE VIS assigns a poster. Confirms the board, then places the encoding, the task, and one result. Does not use the full-paper checklist for a poster track. |
| [vis-related-work](skills/vis-related-work/) | Use when writing IEEE VIS related work. Covers VIS, EuroVis, and CHI visualization papers, and keeps self-citations readable under whichever blind mode you chose. Does not survey all of computer graphics. |
| [vis-reproducibility](skills/vis-reproducibility/) | Use when recording how an IEEE VIS study or case study was produced. Covers the task script, the encoding parameters, and what will not be released. Does not design the study. |
| [vis-review-process](skills/vis-review-process/) | Use when reading IEEE VIS reviews before any rewrite. Separates a challenge to the encoding from a request for a different visual system. Does not draft the response. |
| [vis-submission](skills/vis-submission/) | Use when auditing an IEEE VIS 2026 full paper before upload. Checks the 9-plus-2 page split, the current VGTC template, blind mode, and the stated desk-reject reasons. Does not write the paper. |
| [vis-supplementary](skills/vis-supplementary/) | Use when splitting an IEEE VIS full paper from extra material. Keeps the encoding figure and the task result in the 9 content pages. Does not hide the claim in the last 2 pages. |
| [vis-topic-selection](skills/vis-topic-selection/) | Use when deciding whether a paper belongs at IEEE VIS rather than CHI, EuroVis, or a graphics venue. Tests that the claim is about how a person reads a visual encoding. Does not audit the PDF. |
| [vis-workflow](skills/vis-workflow/) | Use when ordering an IEEE VIS full paper from a frozen encoding claim through the VGTC template and a possible desk reject. Does not write the sections. |
| [vis-writing-style](skills/vis-writing-style/) | Use when revising IEEE VIS prose. Puts the encoding and the reading task on the first page, and refuses a model paper with a chart added at the end. Does not count pages. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/vis/skills/* ~/.claude/skills/
cp -R packs/vis/skills/* ~/.agents/skills/
cp -R packs/vis/skills/* ~/.gemini/config/skills/
```
