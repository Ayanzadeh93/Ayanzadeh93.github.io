# FOCS skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a result in theoretical computer science, aimed at a broad theory audience. A learning-theory paper whose only question is learnability belongs at COLT. A cryptography paper belongs at CRYPTO or Eurocrypt if that is the whole claim.

Call: https://sanjeevkhanna.org/FOCS2026_CFP.html

Stored length: FOCS 2026 call: there is no page limit. Authors are encouraged to submit the full version. Within the first ten pages after the title page, state the merits, the place in prior work, and the key ideas. Proofs must be in the submission so the main claims can be checked. Material other than the abstract, the references, and those first ten pages is read at the committee's discretion. Typeset in 11-point or larger, single column, single spaced, at least 1-inch margins, US Letter. Put references at the end. Confirm the year. This page is a chair's copy of the call, not the IEEE proceedings template.

| Skill | What it does |
|---|---|
| [focs-topic-selection](skills/focs-topic-selection/) | Use when deciding whether a paper belongs at FOCS rather than STOC, SODA, or ICALP. Tests the claim against what FOCS reviews. Does not audit the PDF or write a response. |
| [focs-workflow](skills/focs-workflow/) | Use when ordering a FOCS paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [focs-writing-style](skills/focs-writing-style/) | Use when revising sentences for a FOCS reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [focs-related-work](skills/focs-related-work/) | Use when writing FOCS related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [focs-experiments](skills/focs-experiments/) | Use when choosing the evidence for one FOCS claim. Does not fill the submission form or write the response. |
| [focs-reproducibility](skills/focs-reproducibility/) | Use when recording the proof, split, or command behind a FOCS result. Marks anything not yet done as planned. Does not invent a number. |
| [focs-supplementary](skills/focs-supplementary/) | Use when splitting a FOCS paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [focs-artifact](skills/focs-artifact/) | Use when preparing a FOCS review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [focs-submission](skills/focs-submission/) | Use when auditing a FOCS PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [focs-review-process](skills/focs-review-process/) | Use when reading FOCS reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [focs-author-response](skills/focs-author-response/) | Use when FOCS has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [focs-camera-ready](skills/focs-camera-ready/) | Use after acceptance at FOCS to restore names and apply only the edits the response promised. Does not add a result. |
| [focs-oral](skills/focs-oral/) | Use when cutting an accepted FOCS paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [focs-poster](skills/focs-poster/) | Use when FOCS assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/focs/skills/* ~/.claude/skills/
cp -R packs/focs/skills/* ~/.agents/skills/
cp -R packs/focs/skills/* ~/.gemini/config/skills/
```
