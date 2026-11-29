# FAccT skills

CORE 2026 rank: not A*, A, or B. See [by rank](../by-rank/) for why. The rank is not a submission rule.

The claim is about fairness, accountability, or transparency of a computational system, including who is harmed. A leaderboard paper with a fairness number in one table is a weak fit. If people took part, use the study-ethics skill.

Call: https://fatconference.org/2026/authorguide.html

| Skill | What it does |
|---|---|
| [facct-topic-selection](skills/facct-topic-selection/) | Use when deciding whether FAccT is the right venue rather than CHI, AIES, and the ML venue the model would go to alone. Stops if the claim belongs somewhere else. |
| [facct-workflow](skills/facct-workflow/) | Use when ordering a FAccT paper from a frozen claim to the upload. Does not write the sections. |
| [facct-writing-style](skills/facct-writing-style/) | Use when revising sentences for a FAccT reviewer. Does not check the PDF page count. |
| [facct-related-work](skills/facct-related-work/) | Use when drafting related work for FAccT. Keeps CHI, AIES, and the ML venue the model would go to alone and third-person self-citation. |
| [facct-experiments](skills/facct-experiments/) | Use when choosing the evidence for a FAccT claim. Does not fill the submission form. |
| [facct-reproducibility](skills/facct-reproducibility/) | Use when recording the split, metric, and command behind a FAccT result. |
| [facct-supplementary](skills/facct-supplementary/) | Use when splitting a FAccT paper from extra material reviewers may skip. |
| [facct-artifact](skills/facct-artifact/) | Use when preparing an anonymous review artifact and a later public release for FAccT. |
| [facct-submission](skills/facct-submission/) | Use when auditing a FAccT manuscript before upload. Checks the live call, the template, and anonymity. |
| [facct-review-process](skills/facct-review-process/) | Use when reading FAccT reviews before any rewrite. Does not draft the response. |
| [facct-author-response](skills/facct-author-response/) | Use when writing the FAccT author response or revision. Stays inside the live limit and does not add a new claim. |
| [facct-camera-ready](skills/facct-camera-ready/) | Use after acceptance at FAccT to restore names and apply only the edits the response promised. |
| [facct-oral](skills/facct-oral/) | Use when cutting an accepted FAccT paper into the assigned talk slot. |
| [facct-poster](skills/facct-poster/) | Use when laying out a FAccT poster or demo board. Confirms the format before choosing a size. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/facct/skills/* ~/.claude/skills/
cp -R packs/facct/skills/* ~/.agents/skills/
cp -R packs/facct/skills/* ~/.gemini/config/skills/
```
