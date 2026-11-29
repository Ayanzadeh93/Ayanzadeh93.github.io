# IEEE VR skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a virtual-reality result: a system, a study, or a method about VR. A graphics-only rendering paper may belong at SIGGRAPH. A user study needs the shared study-ethics skill.

Call: https://ieeevr.org/

Stored length: No IEEE VR page limit is stored. Open the current call. Do not reuse a number from IEEE VR's sibling venues. Template and anonymity are whatever the current IEEE VR call names. Sibling conferences in this list are ISMAR, SIGGRAPH, or CHI.

| Skill | What it does |
|---|---|
| [vr-topic-selection](skills/vr-topic-selection/) | Use when deciding whether a paper belongs at IEEE VR rather than ISMAR, SIGGRAPH, or CHI. Tests the claim against what IEEE VR reviews. Does not audit the PDF or write a response. |
| [vr-workflow](skills/vr-workflow/) | Use when ordering an IEEE VR paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [vr-writing-style](skills/vr-writing-style/) | Use when revising sentences for an IEEE VR reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [vr-related-work](skills/vr-related-work/) | Use when writing IEEE VR related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [vr-experiments](skills/vr-experiments/) | Use when choosing the evidence for one IEEE VR claim. Does not fill the submission form or write the response. |
| [vr-reproducibility](skills/vr-reproducibility/) | Use when recording the proof, split, or command behind an IEEE VR result. Marks anything not yet done as planned. Does not invent a number. |
| [vr-supplementary](skills/vr-supplementary/) | Use when splitting an IEEE VR paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [vr-artifact](skills/vr-artifact/) | Use when preparing an IEEE VR review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [vr-submission](skills/vr-submission/) | Use when auditing an IEEE VR PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [vr-review-process](skills/vr-review-process/) | Use when reading IEEE VR reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [vr-author-response](skills/vr-author-response/) | Use when IEEE VR has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [vr-camera-ready](skills/vr-camera-ready/) | Use after acceptance at IEEE VR to restore names and apply only the edits the response promised. Does not add a result. |
| [vr-oral](skills/vr-oral/) | Use when cutting an accepted IEEE VR paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [vr-poster](skills/vr-poster/) | Use when IEEE VR assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/vr/skills/* ~/.claude/skills/
cp -R packs/vr/skills/* ~/.agents/skills/
cp -R packs/vr/skills/* ~/.gemini/config/skills/
```
