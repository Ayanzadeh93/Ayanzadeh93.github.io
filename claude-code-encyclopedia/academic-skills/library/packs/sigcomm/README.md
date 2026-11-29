# SIGCOMM skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a computer-networks result. A wireless-device paper may belong at MobiCom. A security paper about a protocol belongs at a security venue if the attack is the whole claim.

Call: https://www.sigcomm.org/

Stored length: No SIGCOMM page limit is stored. Open the current call. Do not reuse a number from SIGCOMM's sibling venues. Template and anonymity are whatever the current SIGCOMM call names. Sibling conferences in this list are NSDI, INFOCOM, or IMC.

| Skill | What it does |
|---|---|
| [sigcomm-topic-selection](skills/sigcomm-topic-selection/) | Use when deciding whether a paper belongs at SIGCOMM rather than NSDI, INFOCOM, or IMC. Tests the claim against what SIGCOMM reviews. Does not audit the PDF or write a response. |
| [sigcomm-workflow](skills/sigcomm-workflow/) | Use when ordering a SIGCOMM paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [sigcomm-writing-style](skills/sigcomm-writing-style/) | Use when revising sentences for a SIGCOMM reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [sigcomm-related-work](skills/sigcomm-related-work/) | Use when writing SIGCOMM related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [sigcomm-experiments](skills/sigcomm-experiments/) | Use when choosing the evidence for one SIGCOMM claim. Does not fill the submission form or write the response. |
| [sigcomm-reproducibility](skills/sigcomm-reproducibility/) | Use when recording the proof, split, or command behind a SIGCOMM result. Marks anything not yet done as planned. Does not invent a number. |
| [sigcomm-supplementary](skills/sigcomm-supplementary/) | Use when splitting a SIGCOMM paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [sigcomm-artifact](skills/sigcomm-artifact/) | Use when preparing a SIGCOMM review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [sigcomm-submission](skills/sigcomm-submission/) | Use when auditing a SIGCOMM PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [sigcomm-review-process](skills/sigcomm-review-process/) | Use when reading SIGCOMM reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [sigcomm-author-response](skills/sigcomm-author-response/) | Use when SIGCOMM has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [sigcomm-camera-ready](skills/sigcomm-camera-ready/) | Use after acceptance at SIGCOMM to restore names and apply only the edits the response promised. Does not add a result. |
| [sigcomm-oral](skills/sigcomm-oral/) | Use when cutting an accepted SIGCOMM paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [sigcomm-poster](skills/sigcomm-poster/) | Use when SIGCOMM assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/sigcomm/skills/* ~/.claude/skills/
cp -R packs/sigcomm/skills/* ~/.agents/skills/
cp -R packs/sigcomm/skills/* ~/.gemini/config/skills/
```
