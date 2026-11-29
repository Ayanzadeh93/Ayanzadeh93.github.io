# IJCAI skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as an AI result for the main track. The page table on proceedings.ijcai.org is a camera-ready table, not the submission cap. For the cycle that page describes, it allows an accepted paper 7 content pages plus 2 pages that contain only acknowledgements, ethical impact, ethics, contributions, or references, with up to 2 extra pages sold. This pack does not store a submission cap, because the 2026 call URL we opened was not the live call. Take the cap from the current call, and do not use 7 unless that call says 7.

Call: https://proceedings.ijcai.org/info

Stored length: No IJCAI page limit is stored. Open the current call. Do not reuse a number from IJCAI's sibling venues. Template and anonymity are whatever the current IJCAI call names. Sibling conferences in this list are AAAI, NeurIPS, or ICAPS.

| Skill | What it does |
|---|---|
| [ijcai-topic-selection](skills/ijcai-topic-selection/) | Use when deciding whether a paper belongs at IJCAI rather than AAAI, NeurIPS, or ICAPS. Tests the claim against what IJCAI reviews. Does not audit the PDF or write a response. |
| [ijcai-workflow](skills/ijcai-workflow/) | Use when ordering an IJCAI paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [ijcai-writing-style](skills/ijcai-writing-style/) | Use when revising sentences for an IJCAI reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [ijcai-related-work](skills/ijcai-related-work/) | Use when writing IJCAI related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [ijcai-experiments](skills/ijcai-experiments/) | Use when choosing the evidence for one IJCAI claim. Does not fill the submission form or write the response. |
| [ijcai-reproducibility](skills/ijcai-reproducibility/) | Use when recording the proof, split, or command behind an IJCAI result. Marks anything not yet done as planned. Does not invent a number. |
| [ijcai-supplementary](skills/ijcai-supplementary/) | Use when splitting an IJCAI paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [ijcai-artifact](skills/ijcai-artifact/) | Use when preparing an IJCAI review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [ijcai-submission](skills/ijcai-submission/) | Use when auditing an IJCAI PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [ijcai-review-process](skills/ijcai-review-process/) | Use when reading IJCAI reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [ijcai-author-response](skills/ijcai-author-response/) | Use when IJCAI has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [ijcai-camera-ready](skills/ijcai-camera-ready/) | Use after acceptance at IJCAI to restore names and apply only the edits the response promised. Does not add a result. |
| [ijcai-oral](skills/ijcai-oral/) | Use when cutting an accepted IJCAI paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [ijcai-poster](skills/ijcai-poster/) | Use when IJCAI assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/ijcai/skills/* ~/.claude/skills/
cp -R packs/ijcai/skills/* ~/.agents/skills/
cp -R packs/ijcai/skills/* ~/.gemini/config/skills/
```
