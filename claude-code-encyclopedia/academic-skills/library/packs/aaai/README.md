# AAAI skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as one sentence a general AI reviewer can judge: a method, a result, or a system. A vision-only detector with no broader AI question belongs at CVPR. A learning-theory proof with no algorithmic claim belongs at COLT.

Call: https://aaai.org/conference/aaai/aaai-27/submission-instructions/

Stored length: AAAI-27 snapshot: the main PDF may have up to 9 pages. Pages 8 and 9 are only for references, so the content cap is 7 pages, including figures, tables, and any ethical statement. US Letter, two columns, the AAAI author kit. Confirm this on the current instructions before you count.

| Skill | What it does |
|---|---|
| [aaai-topic-selection](skills/aaai-topic-selection/) | Use when deciding whether a paper belongs at AAAI rather than IJCAI, NeurIPS, or ICML. Tests the claim against what AAAI reviews. Does not audit the PDF or write a response. |
| [aaai-workflow](skills/aaai-workflow/) | Use when ordering an AAAI paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [aaai-writing-style](skills/aaai-writing-style/) | Use when revising sentences for an AAAI reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [aaai-related-work](skills/aaai-related-work/) | Use when writing AAAI related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [aaai-experiments](skills/aaai-experiments/) | Use when choosing the evidence for one AAAI claim. Does not fill the submission form or write the response. |
| [aaai-reproducibility](skills/aaai-reproducibility/) | Use when recording the proof, split, or command behind an AAAI result. Marks anything not yet done as planned. Does not invent a number. |
| [aaai-supplementary](skills/aaai-supplementary/) | Use when splitting an AAAI paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [aaai-artifact](skills/aaai-artifact/) | Use when preparing an AAAI review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [aaai-submission](skills/aaai-submission/) | Use when auditing an AAAI PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [aaai-review-process](skills/aaai-review-process/) | Use when reading AAAI reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [aaai-author-response](skills/aaai-author-response/) | Use when AAAI has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [aaai-camera-ready](skills/aaai-camera-ready/) | Use after acceptance at AAAI to restore names and apply only the edits the response promised. Does not add a result. |
| [aaai-oral](skills/aaai-oral/) | Use when cutting an accepted AAAI paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [aaai-poster](skills/aaai-poster/) | Use when AAAI assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/aaai/skills/* ~/.claude/skills/
cp -R packs/aaai/skills/* ~/.agents/skills/
cp -R packs/aaai/skills/* ~/.gemini/config/skills/
```
