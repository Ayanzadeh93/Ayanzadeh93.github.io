# NDSS skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a security result with an adversary, a defense, a measurement, or a proof. A cryptographic construction and its proof, with no system, belongs at CRYPTO or Eurocrypt.

Call: https://www.ndss-symposium.org/

Stored length: No NDSS page limit is stored. Open the current call. Do not reuse a number from NDSS's sibling venues. Template and anonymity are whatever the current NDSS call names. Sibling conferences in this list are IEEE S&P, USENIX Security, or CCS.

| Skill | What it does |
|---|---|
| [ndss-topic-selection](skills/ndss-topic-selection/) | Use when deciding whether a paper belongs at NDSS rather than IEEE S&P, USENIX Security, or CCS. Tests the claim against what NDSS reviews. Does not audit the PDF or write a response. |
| [ndss-workflow](skills/ndss-workflow/) | Use when ordering an NDSS paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [ndss-writing-style](skills/ndss-writing-style/) | Use when revising sentences for an NDSS reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [ndss-related-work](skills/ndss-related-work/) | Use when writing NDSS related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [ndss-experiments](skills/ndss-experiments/) | Use when choosing the evidence for one NDSS claim. Does not fill the submission form or write the response. |
| [ndss-reproducibility](skills/ndss-reproducibility/) | Use when recording the proof, split, or command behind an NDSS result. Marks anything not yet done as planned. Does not invent a number. |
| [ndss-supplementary](skills/ndss-supplementary/) | Use when splitting an NDSS paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [ndss-artifact](skills/ndss-artifact/) | Use when preparing an NDSS review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [ndss-submission](skills/ndss-submission/) | Use when auditing an NDSS PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [ndss-review-process](skills/ndss-review-process/) | Use when reading NDSS reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [ndss-author-response](skills/ndss-author-response/) | Use when NDSS has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [ndss-camera-ready](skills/ndss-camera-ready/) | Use after acceptance at NDSS to restore names and apply only the edits the response promised. Does not add a result. |
| [ndss-oral](skills/ndss-oral/) | Use when cutting an accepted NDSS paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [ndss-poster](skills/ndss-poster/) | Use when NDSS assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/ndss/skills/* ~/.claude/skills/
cp -R packs/ndss/skills/* ~/.agents/skills/
cp -R packs/ndss/skills/* ~/.gemini/config/skills/
```
