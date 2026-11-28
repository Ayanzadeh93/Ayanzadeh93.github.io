# CAV skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as computer-aided verification of hardware or software. Pick the category before you write: regular paper, short tool paper, short application paper, or industrial report. They do not share a length or an anonymity rule.

Call: http://conferences.i-cav.org/2026/cfp/

Stored length: CAV 2026 call: regular papers 18 pages maximum, LNCS, anonymized. Short tool papers, short application papers, and industrial reports are 10 pages maximum. Limits exclude references and appendices. Reviewers need not read the appendix. Camera-ready regular papers may go to 20 pages, excluding the bibliography and the data-availability statement. Tool and application camera-ready papers may go to 12.

| Skill | What it does |
|---|---|
| [cav-topic-selection](skills/cav-topic-selection/) | Use when deciding whether a paper belongs at CAV rather than TACAS, PLDI, or FMCAD. Tests the claim against what CAV reviews. Does not audit the PDF or write a response. |
| [cav-workflow](skills/cav-workflow/) | Use when ordering a CAV paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [cav-writing-style](skills/cav-writing-style/) | Use when revising sentences for a CAV reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [cav-related-work](skills/cav-related-work/) | Use when writing CAV related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [cav-experiments](skills/cav-experiments/) | Use when choosing the evidence for one CAV claim. Does not fill the submission form or write the response. |
| [cav-reproducibility](skills/cav-reproducibility/) | Use when recording the proof, split, or command behind a CAV result. Marks anything not yet done as planned. Does not invent a number. |
| [cav-supplementary](skills/cav-supplementary/) | Use when splitting a CAV paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [cav-artifact](skills/cav-artifact/) | Use when preparing a CAV review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [cav-submission](skills/cav-submission/) | Use when auditing a CAV PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [cav-review-process](skills/cav-review-process/) | Use when reading CAV reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [cav-author-response](skills/cav-author-response/) | Use when CAV has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [cav-camera-ready](skills/cav-camera-ready/) | Use after acceptance at CAV to restore names and apply only the edits the response promised. Does not add a result. |
| [cav-oral](skills/cav-oral/) | Use when cutting an accepted CAV paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [cav-poster](skills/cav-poster/) | Use when CAV assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/cav/skills/* ~/.claude/skills/
cp -R packs/cav/skills/* ~/.agents/skills/
cp -R packs/cav/skills/* ~/.gemini/config/skills/
```
