# CCS skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a security or privacy claim with an adversary, a defense, a measurement of a real system, or a proof. A performance paper with no adversary belongs at a systems venue. A cryptographic construction and its proof belong at CRYPTO or Eurocrypt if that is the whole claim.

Call: https://www.sigsac.org/

Stored length: No CCS page limit is stored. Open the current year's call before you count pages or tell anyone a paper is over length. Recent cycles have used the ACM sigconf template. Confirm that too. Do not import a USENIX Security or IEEE S&P cap.

| Skill | What it does |
|---|---|
| [ccs-topic-selection](skills/ccs-topic-selection/) | Use when deciding whether a paper belongs at CCS rather than IEEE S&P, USENIX Security, or NDSS. Tests the claim against what CCS reviews. Does not audit the PDF or write a response. |
| [ccs-workflow](skills/ccs-workflow/) | Use when ordering a CCS paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [ccs-writing-style](skills/ccs-writing-style/) | Use when revising sentences for a CCS reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [ccs-related-work](skills/ccs-related-work/) | Use when writing CCS related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [ccs-experiments](skills/ccs-experiments/) | Use when choosing the evidence for one CCS claim. Does not fill the submission form or write the response. |
| [ccs-reproducibility](skills/ccs-reproducibility/) | Use when recording the proof, split, or command behind a CCS result. Marks anything not yet done as planned. Does not invent a number. |
| [ccs-supplementary](skills/ccs-supplementary/) | Use when splitting a CCS paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [ccs-artifact](skills/ccs-artifact/) | Use when preparing a CCS review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [ccs-submission](skills/ccs-submission/) | Use when auditing a CCS PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [ccs-review-process](skills/ccs-review-process/) | Use when reading CCS reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [ccs-author-response](skills/ccs-author-response/) | Use when CCS has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [ccs-camera-ready](skills/ccs-camera-ready/) | Use after acceptance at CCS to restore names and apply only the edits the response promised. Does not add a result. |
| [ccs-oral](skills/ccs-oral/) | Use when cutting an accepted CCS paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [ccs-poster](skills/ccs-poster/) | Use when CCS assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/ccs/skills/* ~/.claude/skills/
cp -R packs/ccs/skills/* ~/.agents/skills/
cp -R packs/ccs/skills/* ~/.gemini/config/skills/
```
