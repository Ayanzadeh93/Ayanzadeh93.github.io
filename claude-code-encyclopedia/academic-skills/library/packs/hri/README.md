# HRI skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a human-robot interaction result: a study, a system, a design, or a method about people and robots. A robot-learning paper with no human question belongs at CoRL or ICRA. A general HCI study with no robot belongs at CHI.

Call: https://humanrobotinteraction.org/2026/full-papers/

Stored length: HRI 2026 full papers: up to eight pages, including figures, excluding references, in ACM sigconf, double column, US Letter. Not the SIGCHI template. Submissions longer than eight content pages are desk-rejected and not reviewed. An abstract is required about a week before the paper. Five tracks: Theory and Methods, Design, Technical, Systems, and User Studies. Pick one main track and an optional second. Confirm the year.

| Skill | What it does |
|---|---|
| [hri-topic-selection](skills/hri-topic-selection/) | Use when deciding whether a paper belongs at HRI rather than CHI, IUI, or RO-MAN. Tests the claim against what HRI reviews. Does not audit the PDF or write a response. |
| [hri-workflow](skills/hri-workflow/) | Use when ordering an HRI paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [hri-writing-style](skills/hri-writing-style/) | Use when revising sentences for an HRI reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [hri-related-work](skills/hri-related-work/) | Use when writing HRI related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [hri-experiments](skills/hri-experiments/) | Use when choosing the evidence for one HRI claim. Does not fill the submission form or write the response. |
| [hri-reproducibility](skills/hri-reproducibility/) | Use when recording the proof, split, or command behind an HRI result. Marks anything not yet done as planned. Does not invent a number. |
| [hri-supplementary](skills/hri-supplementary/) | Use when splitting an HRI paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [hri-artifact](skills/hri-artifact/) | Use when preparing an HRI review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [hri-submission](skills/hri-submission/) | Use when auditing an HRI PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [hri-review-process](skills/hri-review-process/) | Use when reading HRI reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [hri-author-response](skills/hri-author-response/) | Use when HRI has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [hri-camera-ready](skills/hri-camera-ready/) | Use after acceptance at HRI to restore names and apply only the edits the response promised. Does not add a result. |
| [hri-oral](skills/hri-oral/) | Use when cutting an accepted HRI paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [hri-poster](skills/hri-poster/) | Use when HRI assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/hri/skills/* ~/.claude/skills/
cp -R packs/hri/skills/* ~/.agents/skills/
cp -R packs/hri/skills/* ~/.gemini/config/skills/
```
