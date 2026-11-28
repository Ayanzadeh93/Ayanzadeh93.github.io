# LICS skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a logic-in-computer-science result. A programming-language system belongs at PLDI. A pure complexity paper may belong at STOC or FOCS.

Call: https://lics.siglog.org/

Stored length: No LICS page limit is stored. Open the current call. Do not reuse a number from LICS's sibling venues. Template and anonymity are whatever the current LICS call names. Sibling conferences in this list are POPL, ICALP, or LICS's sister meetings.

| Skill | What it does |
|---|---|
| [lics-topic-selection](skills/lics-topic-selection/) | Use when deciding whether a paper belongs at LICS rather than POPL, ICALP, or LICS's sister meetings. Tests the claim against what LICS reviews. Does not audit the PDF or write a response. |
| [lics-workflow](skills/lics-workflow/) | Use when ordering a LICS paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [lics-writing-style](skills/lics-writing-style/) | Use when revising sentences for a LICS reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [lics-related-work](skills/lics-related-work/) | Use when writing LICS related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [lics-experiments](skills/lics-experiments/) | Use when choosing the evidence for one LICS claim. Does not fill the submission form or write the response. |
| [lics-reproducibility](skills/lics-reproducibility/) | Use when recording the proof, split, or command behind a LICS result. Marks anything not yet done as planned. Does not invent a number. |
| [lics-supplementary](skills/lics-supplementary/) | Use when splitting a LICS paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [lics-artifact](skills/lics-artifact/) | Use when preparing a LICS review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [lics-submission](skills/lics-submission/) | Use when auditing a LICS PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [lics-review-process](skills/lics-review-process/) | Use when reading LICS reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [lics-author-response](skills/lics-author-response/) | Use when LICS has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [lics-camera-ready](skills/lics-camera-ready/) | Use after acceptance at LICS to restore names and apply only the edits the response promised. Does not add a result. |
| [lics-oral](skills/lics-oral/) | Use when cutting an accepted LICS paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [lics-poster](skills/lics-poster/) | Use when LICS assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/lics/skills/* ~/.claude/skills/
cp -R packs/lics/skills/* ~/.agents/skills/
cp -R packs/lics/skills/* ~/.gemini/config/skills/
```
