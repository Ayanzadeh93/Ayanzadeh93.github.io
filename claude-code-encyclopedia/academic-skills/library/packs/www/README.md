# The Web Conference skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a result about the Web: a web system, a web mining method, or a web study. Tracks differ. Open the track call. A general ML paper belongs at an ML venue.

Call: https://www2026.thewebconf.org/

Stored length: No The Web Conference page limit is stored. Open the current call. Do not reuse a number from The Web Conference's sibling venues. Template and anonymity are whatever the current call for The Web Conference names. Sibling conferences in this list are SIGIR, KDD, or WWW's own tracks.

| Skill | What it does |
|---|---|
| [www-topic-selection](skills/www-topic-selection/) | Use when deciding whether a paper belongs at The Web Conference rather than SIGIR, KDD, or WWW's own tracks. Tests the claim against what The Web Conference reviews. Does not audit the PDF or write a response. |
| [www-workflow](skills/www-workflow/) | Use when ordering a paper for The Web Conference from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [www-writing-style](skills/www-writing-style/) | Use when revising sentences for a reviewer at The Web Conference. Puts the claim on the first page. Does not count pages or strip the author block. |
| [www-related-work](skills/www-related-work/) | Use when writing The Web Conference related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [www-experiments](skills/www-experiments/) | Use when choosing the evidence for one The Web Conference claim. Does not fill the submission form or write the response. |
| [www-reproducibility](skills/www-reproducibility/) | Use when recording the proof, split, or command behind a result for The Web Conference. Marks anything not yet done as planned. Does not invent a number. |
| [www-supplementary](skills/www-supplementary/) | Use when splitting a paper for The Web Conference from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [www-artifact](skills/www-artifact/) | Use when preparing a review artifact for The Web Conference and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [www-submission](skills/www-submission/) | Use when auditing a PDF for The Web Conference before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [www-review-process](skills/www-review-process/) | Use when reading The Web Conference reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [www-author-response](skills/www-author-response/) | Use when The Web Conference has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [www-camera-ready](skills/www-camera-ready/) | Use after acceptance at The Web Conference to restore names and apply only the edits the response promised. Does not add a result. |
| [www-oral](skills/www-oral/) | Use when cutting an accepted paper for The Web Conference into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [www-poster](skills/www-poster/) | Use when The Web Conference assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/www/skills/* ~/.claude/skills/
cp -R packs/www/skills/* ~/.agents/skills/
cp -R packs/www/skills/* ~/.gemini/config/skills/
```
