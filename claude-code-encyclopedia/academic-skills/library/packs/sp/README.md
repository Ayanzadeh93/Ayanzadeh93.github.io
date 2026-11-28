# IEEE S&P skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a security or privacy result. The pack id is sp. A cryptographic proof with no system belongs at CRYPTO or Eurocrypt. Do not reuse a USENIX Security page cap.

Call: https://www.ieee-security.org/

Stored length: No IEEE S&P page limit is stored. Open the current call. Do not reuse a number from IEEE S&P's sibling venues. Template and anonymity are whatever the current IEEE S&P call names. Sibling conferences in this list are USENIX Security, CCS, or NDSS.

| Skill | What it does |
|---|---|
| [sp-topic-selection](skills/sp-topic-selection/) | Use when deciding whether a paper belongs at IEEE S&P rather than USENIX Security, CCS, or NDSS. Tests the claim against what IEEE S&P reviews. Does not audit the PDF or write a response. |
| [sp-workflow](skills/sp-workflow/) | Use when ordering a IEEE S&P paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [sp-writing-style](skills/sp-writing-style/) | Use when revising sentences for a IEEE S&P reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [sp-related-work](skills/sp-related-work/) | Use when writing IEEE S&P related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [sp-experiments](skills/sp-experiments/) | Use when choosing the evidence for one IEEE S&P claim. Does not fill the submission form or write the response. |
| [sp-reproducibility](skills/sp-reproducibility/) | Use when recording the proof, split, or command behind a IEEE S&P result. Marks anything not yet done as planned. Does not invent a number. |
| [sp-supplementary](skills/sp-supplementary/) | Use when splitting a IEEE S&P paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [sp-artifact](skills/sp-artifact/) | Use when preparing a IEEE S&P review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [sp-submission](skills/sp-submission/) | Use when auditing a IEEE S&P PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [sp-review-process](skills/sp-review-process/) | Use when reading IEEE S&P reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [sp-author-response](skills/sp-author-response/) | Use when IEEE S&P has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [sp-camera-ready](skills/sp-camera-ready/) | Use after acceptance at IEEE S&P to restore names and apply only the edits the response promised. Does not add a result. |
| [sp-oral](skills/sp-oral/) | Use when cutting an accepted IEEE S&P paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [sp-poster](skills/sp-poster/) | Use when IEEE S&P assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/sp/skills/* ~/.claude/skills/
cp -R packs/sp/skills/* ~/.agents/skills/
cp -R packs/sp/skills/* ~/.gemini/config/skills/
```
