# ACM Multimedia skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a multimedia claim: image, video, audio, or a multimodal system, and name the track. A vision-only detection paper belongs at CVPR. A dataset paper is a different track and is not transferred.

Call: https://2026.acmmm.org/site/author-instructions.html

Stored length: ACM Multimedia 2026 snapshot, main technical track: up to 8 pages plus 2 pages for references, ACM double column. Dataset papers are 6 pages plus 2 for references. Demo and video papers are 2 pages. Confirm the track. Do not apply the main-track cap to a dataset paper.

| Skill | What it does |
|---|---|
| [acmmm-topic-selection](skills/acmmm-topic-selection/) | Use when deciding whether a paper belongs at ACM Multimedia rather than CVPR, SIGGRAPH, or ICME. Tests the claim against what ACM Multimedia reviews. Does not audit the PDF or write a response. |
| [acmmm-workflow](skills/acmmm-workflow/) | Use when ordering an ACM Multimedia paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [acmmm-writing-style](skills/acmmm-writing-style/) | Use when revising sentences for an ACM Multimedia reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [acmmm-related-work](skills/acmmm-related-work/) | Use when writing ACM Multimedia related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [acmmm-experiments](skills/acmmm-experiments/) | Use when choosing the evidence for one ACM Multimedia claim. Does not fill the submission form or write the response. |
| [acmmm-reproducibility](skills/acmmm-reproducibility/) | Use when recording the proof, split, or command behind an ACM Multimedia result. Marks anything not yet done as planned. Does not invent a number. |
| [acmmm-supplementary](skills/acmmm-supplementary/) | Use when splitting an ACM Multimedia paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [acmmm-artifact](skills/acmmm-artifact/) | Use when preparing an ACM Multimedia review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [acmmm-submission](skills/acmmm-submission/) | Use when auditing an ACM Multimedia PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [acmmm-review-process](skills/acmmm-review-process/) | Use when reading ACM Multimedia reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [acmmm-author-response](skills/acmmm-author-response/) | Use when ACM Multimedia has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [acmmm-camera-ready](skills/acmmm-camera-ready/) | Use after acceptance at ACM Multimedia to restore names and apply only the edits the response promised. Does not add a result. |
| [acmmm-oral](skills/acmmm-oral/) | Use when cutting an accepted ACM Multimedia paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [acmmm-poster](skills/acmmm-poster/) | Use when ACM Multimedia assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/acmmm/skills/* ~/.claude/skills/
cp -R packs/acmmm/skills/* ~/.agents/skills/
cp -R packs/acmmm/skills/* ~/.gemini/config/skills/
```
