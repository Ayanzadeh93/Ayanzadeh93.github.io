# USENIX Security skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a security result with an adversary. Open the current USENIX Security call for the page cap. OSDI's 12-page rule is a different USENIX conference. Do not reuse it.

Call: https://www.usenix.org/

Stored length: No USENIX Security page limit is stored. Open the current call. Do not reuse a number from USENIX Security's sibling venues. Template and anonymity are whatever the current USENIX Security call names. Sibling conferences in this list are IEEE S&P, CCS, or NDSS.

| Skill | What it does |
|---|---|
| [usenix-security-topic-selection](skills/usenix-security-topic-selection/) | Use when deciding whether a paper belongs at USENIX Security rather than IEEE S&P, CCS, or NDSS. Tests the claim against what USENIX Security reviews. Does not audit the PDF or write a response. |
| [usenix-security-workflow](skills/usenix-security-workflow/) | Use when ordering a USENIX Security paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [usenix-security-writing-style](skills/usenix-security-writing-style/) | Use when revising sentences for a USENIX Security reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [usenix-security-related-work](skills/usenix-security-related-work/) | Use when writing USENIX Security related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [usenix-security-experiments](skills/usenix-security-experiments/) | Use when choosing the evidence for one USENIX Security claim. Does not fill the submission form or write the response. |
| [usenix-security-reproducibility](skills/usenix-security-reproducibility/) | Use when recording the proof, split, or command behind a USENIX Security result. Marks anything not yet done as planned. Does not invent a number. |
| [usenix-security-supplementary](skills/usenix-security-supplementary/) | Use when splitting a USENIX Security paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [usenix-security-artifact](skills/usenix-security-artifact/) | Use when preparing a USENIX Security review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [usenix-security-submission](skills/usenix-security-submission/) | Use when auditing a USENIX Security PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [usenix-security-review-process](skills/usenix-security-review-process/) | Use when reading USENIX Security reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [usenix-security-author-response](skills/usenix-security-author-response/) | Use when USENIX Security has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [usenix-security-camera-ready](skills/usenix-security-camera-ready/) | Use after acceptance at USENIX Security to restore names and apply only the edits the response promised. Does not add a result. |
| [usenix-security-oral](skills/usenix-security-oral/) | Use when cutting an accepted USENIX Security paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [usenix-security-poster](skills/usenix-security-poster/) | Use when USENIX Security assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/usenix-security/skills/* ~/.claude/skills/
cp -R packs/usenix-security/skills/* ~/.agents/skills/
cp -R packs/usenix-security/skills/* ~/.gemini/config/skills/
```
