# COLT skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a theorem about learning. An empirical benchmark with no theorem belongs at ICML or NeurIPS. A vision system belongs at CVPR. Experiments may support the theory. They do not replace the proof.

Call: https://learningtheory.org/colt2026/cfp.html

Stored length: COLT 2026 call: the main body is limited to 12 PMLR-formatted pages, excluding references. References and appendices have no page limit. Proofs required to substantiate the results must be in the submission. Reviewers judge the main paper first, so the 12 pages have to carry the argument. Confirm the year. COLT 2026 dates are a snapshot.

| Skill | What it does |
|---|---|
| [colt-topic-selection](skills/colt-topic-selection/) | Use when deciding whether a paper belongs at COLT rather than STOC, NeurIPS, or ICML. Tests the claim against what COLT reviews. Does not audit the PDF or write a response. |
| [colt-workflow](skills/colt-workflow/) | Use when ordering a COLT paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [colt-writing-style](skills/colt-writing-style/) | Use when revising sentences for a COLT reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [colt-related-work](skills/colt-related-work/) | Use when writing COLT related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [colt-experiments](skills/colt-experiments/) | Use when choosing the evidence for one COLT claim. Does not fill the submission form or write the response. |
| [colt-reproducibility](skills/colt-reproducibility/) | Use when recording the proof, split, or command behind a COLT result. Marks anything not yet done as planned. Does not invent a number. |
| [colt-supplementary](skills/colt-supplementary/) | Use when splitting a COLT paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [colt-artifact](skills/colt-artifact/) | Use when preparing a COLT review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [colt-submission](skills/colt-submission/) | Use when auditing a COLT PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [colt-review-process](skills/colt-review-process/) | Use when reading COLT reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [colt-author-response](skills/colt-author-response/) | Use when COLT has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [colt-camera-ready](skills/colt-camera-ready/) | Use after acceptance at COLT to restore names and apply only the edits the response promised. Does not add a result. |
| [colt-oral](skills/colt-oral/) | Use when cutting an accepted COLT paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [colt-poster](skills/colt-poster/) | Use when COLT assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/colt/skills/* ~/.claude/skills/
cp -R packs/colt/skills/* ~/.agents/skills/
cp -R packs/colt/skills/* ~/.gemini/config/skills/
```
