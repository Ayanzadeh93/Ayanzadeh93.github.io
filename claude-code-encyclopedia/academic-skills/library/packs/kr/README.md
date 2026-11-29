# KR skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a knowledge-representation result: a logic, a reasoning method, or a complexity result about one. An empirical ML paper belongs at an ML venue.

Call: https://kr.org/

Stored length: No KR page limit is stored. Open the current call. Do not reuse a number from KR's sibling venues. Template and anonymity are whatever the current KR call names. Sibling conferences in this list are AAAI, IJCAI, or ICAPS.

| Skill | What it does |
|---|---|
| [kr-topic-selection](skills/kr-topic-selection/) | Use when deciding whether a paper belongs at KR rather than AAAI, IJCAI, or ICAPS. Tests the claim against what KR reviews. Does not audit the PDF or write a response. |
| [kr-workflow](skills/kr-workflow/) | Use when ordering a KR paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [kr-writing-style](skills/kr-writing-style/) | Use when revising sentences for a KR reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [kr-related-work](skills/kr-related-work/) | Use when writing KR related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [kr-experiments](skills/kr-experiments/) | Use when choosing the evidence for one KR claim. Does not fill the submission form or write the response. |
| [kr-reproducibility](skills/kr-reproducibility/) | Use when recording the proof, split, or command behind a KR result. Marks anything not yet done as planned. Does not invent a number. |
| [kr-supplementary](skills/kr-supplementary/) | Use when splitting a KR paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [kr-artifact](skills/kr-artifact/) | Use when preparing a KR review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [kr-submission](skills/kr-submission/) | Use when auditing a KR PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [kr-review-process](skills/kr-review-process/) | Use when reading KR reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [kr-author-response](skills/kr-author-response/) | Use when KR has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [kr-camera-ready](skills/kr-camera-ready/) | Use after acceptance at KR to restore names and apply only the edits the response promised. Does not add a result. |
| [kr-oral](skills/kr-oral/) | Use when cutting an accepted KR paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [kr-poster](skills/kr-poster/) | Use when KR assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/kr/skills/* ~/.claude/skills/
cp -R packs/kr/skills/* ~/.agents/skills/
cp -R packs/kr/skills/* ~/.gemini/config/skills/
```
