# DATE skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about DATE

Preprints may be posted only after the decision. The author list and its order are frozen at the deadline, each paper needs its own full registration at the author rate, and only an author may present. The committee may accept a full submission as a two-page extended abstract. Every accepted paper needs a pre-recorded video.

Call: https://www.date-conference.com/call-for-papers

Stored length: 6 pages plus one page only for references. Read on 2026-11-29 from the 2027 call.

| Skill | What it does |
|---|---|
| [date-topic-selection](skills/date-topic-selection/) | Use when deciding whether hardware, embedded, or EDA work fits DATE, in track D, A, T, or E, or as late breaking or project paper. Tests what it changes in a design flow. Does not prepare files. |
| [date-workflow](skills/date-workflow/) | Use when planning a DATE paper through abstract, strict manuscript deadline, notification, camera-ready with registration, and video. Enforces the author freeze and preprint ban. Does not write. |
| [date-writing-style](skills/date-writing-style/) | Use when writing six DATE pages: flow step first, result with stage and corner, and IEEE AI disclosure. Suits D, A, T, and E tracks. Does not check geometry. |
| [date-related-work](skills/date-related-work/) | Use when comparing DATE work with academic and commercial tools in a page or less, citing in full and blind. Aligns node, stage, and effort. Does not rerun tools. |
| [date-experiments](skills/date-experiments/) | Use when designing DATE experiments for EDA algorithms, circuits, accelerators, test, or embedded systems. Sets seeds, corners, splits by design, and sign-off. Does not store results. |
| [date-reproducibility](skills/date-reproducibility/) | Use when recording EDA runs, technology files, seeds, and silicon or platform data behind DATE numbers. Deals with licensed tools and confidential kits. Does not release files. |
| [date-supplementary](skills/date-supplementary/) | Use when a DATE paper overflows six pages or comes back as a two-page extended abstract. No appendix or supplement is described. Does not change methods. |
| [date-artifact](skills/date-artifact/) | Use when sharing DATE code, flows, or data. The call describes no artifact evaluation, so this covers blind links, confidential kits, and release after the decision. Does not validate results. |
| [date-submission](skills/date-submission/) | Use when auditing a DATE PDF and Softconf entry. Checks 6 plus 1 pages, 10 pt, no page numbers or copyright, blindness, prefixes, topics, frozen authors, and no preprint. Does not edit. |
| [date-review-process](skills/date-review-process/) | Use when DATE notifies: regular paper, extended abstract, or rejection. No rebuttal is described. Reads reviews and settles form, registration, and next venue. Does not write letters. |
| [date-author-response](skills/date-author-response/) | Use when someone expects a DATE rebuttal. None is described, so this covers legitimate chair messages, the camera-ready change list, and pre-empting reviews in six pages. Does not contact reviewers. |
| [date-camera-ready](skills/date-camera-ready/) | Use after DATE acceptance in any form. Applies A4 geometry, strict limits, Softconf upload, title and abstract confirmation, registration per paper, and the video. Does not alter authors. |
| [date-oral](skills/date-oral/) | Use when preparing a DATE presentation and its required video. Walks one design through the flow step and prepares for poster-supported interaction. Does not design the board. |
| [date-poster](skills/date-poster/) | Use when preparing the poster-supported interaction that accompanies DATE presentations, an extended abstract, or late breaking results. Confirms size first. Does not replace the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/date/skills/* ~/.claude/skills/
cp -R packs/date/skills/* ~/.agents/skills/
cp -R packs/date/skills/* ~/.gemini/config/skills/
```
