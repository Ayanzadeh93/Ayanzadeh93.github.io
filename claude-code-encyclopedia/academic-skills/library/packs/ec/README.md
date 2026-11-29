# EC skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a claim that connects computation and economics: incentives, auctions, mechanism design, or a proved property of an algorithm. An empirical ML paper with no economic question belongs at an ML venue. A pure complexity paper belongs at STOC or FOCS.

Call: https://ec26.sigecom.org/call-for-contributions-acm/papers/

Stored length: EC 2026 call: the body, excluding the title page and the bibliography, may be up to 18 pages. The title page holds the title, the submission number, and the abstract, and it may hold a table of contents. An appendix of any length is allowed for review only and is not published. Reviewers need not read it. EC 2026 is a snapshot. Confirm the next year's call.

| Skill | What it does |
|---|---|
| [ec-topic-selection](skills/ec-topic-selection/) | Use when deciding whether a paper belongs at EC rather than WINE, COLT, or AAAI. Tests the claim against what EC reviews. Does not audit the PDF or write a response. |
| [ec-workflow](skills/ec-workflow/) | Use when ordering an EC paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [ec-writing-style](skills/ec-writing-style/) | Use when revising sentences for an EC reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [ec-related-work](skills/ec-related-work/) | Use when writing EC related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [ec-experiments](skills/ec-experiments/) | Use when choosing the evidence for one EC claim. Does not fill the submission form or write the response. |
| [ec-reproducibility](skills/ec-reproducibility/) | Use when recording the proof, split, or command behind an EC result. Marks anything not yet done as planned. Does not invent a number. |
| [ec-supplementary](skills/ec-supplementary/) | Use when splitting an EC paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [ec-artifact](skills/ec-artifact/) | Use when preparing an EC review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [ec-submission](skills/ec-submission/) | Use when auditing an EC PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [ec-review-process](skills/ec-review-process/) | Use when reading EC reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [ec-author-response](skills/ec-author-response/) | Use when EC has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [ec-camera-ready](skills/ec-camera-ready/) | Use after acceptance at EC to restore names and apply only the edits the response promised. Does not add a result. |
| [ec-oral](skills/ec-oral/) | Use when cutting an accepted EC paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [ec-poster](skills/ec-poster/) | Use when EC assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/ec/skills/* ~/.claude/skills/
cp -R packs/ec/skills/* ~/.agents/skills/
cp -R packs/ec/skills/* ~/.gemini/config/skills/
```
