# CRYPTO skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a cryptographic result: a definition, a construction, a proof, or an attack on a construction. A systems defense that does not make a cryptographic claim belongs at CCS or a security venue. An applied measurement belongs there too.

Call: https://crypto.iacr.org/

Stored length: No CRYPTO page limit is stored. Open the current IACR CRYPTO call. Do not reuse a Eurocrypt, CCS, or TCC cap from another year. The format has historically been Springer LNCS. Confirm that on the current page before you build.

| Skill | What it does |
|---|---|
| [crypto-topic-selection](skills/crypto-topic-selection/) | Use when deciding whether a paper belongs at CRYPTO rather than Eurocrypt, TCC, or CCS. Tests the claim against what CRYPTO reviews. Does not audit the PDF or write a response. |
| [crypto-workflow](skills/crypto-workflow/) | Use when ordering a CRYPTO paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [crypto-writing-style](skills/crypto-writing-style/) | Use when revising sentences for a CRYPTO reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [crypto-related-work](skills/crypto-related-work/) | Use when writing CRYPTO related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [crypto-experiments](skills/crypto-experiments/) | Use when choosing the evidence for one CRYPTO claim. Does not fill the submission form or write the response. |
| [crypto-reproducibility](skills/crypto-reproducibility/) | Use when recording the proof, split, or command behind a CRYPTO result. Marks anything not yet done as planned. Does not invent a number. |
| [crypto-supplementary](skills/crypto-supplementary/) | Use when splitting a CRYPTO paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [crypto-artifact](skills/crypto-artifact/) | Use when preparing a CRYPTO review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [crypto-submission](skills/crypto-submission/) | Use when auditing a CRYPTO PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [crypto-review-process](skills/crypto-review-process/) | Use when reading CRYPTO reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [crypto-author-response](skills/crypto-author-response/) | Use when CRYPTO has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [crypto-camera-ready](skills/crypto-camera-ready/) | Use after acceptance at CRYPTO to restore names and apply only the edits the response promised. Does not add a result. |
| [crypto-oral](skills/crypto-oral/) | Use when cutting an accepted CRYPTO paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [crypto-poster](skills/crypto-poster/) | Use when CRYPTO assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/crypto/skills/* ~/.claude/skills/
cp -R packs/crypto/skills/* ~/.agents/skills/
cp -R packs/crypto/skills/* ~/.gemini/config/skills/
```
