# ICALP skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a theoretical computer science result, and pick Track A or Track B before you write. The two tracks have different submission sites. A paper about a system belongs at a systems venue.

Call: https://icalppodcspaa2026.cs.rhul.ac.uk/icalp-cfp

Stored length: ICALP 2026: there is no page limit. Submit the full version. The title page has the title, no author information, and an abstract. Within the first ten pages after the title page, present the merits, the contributions, and the key ideas. Proofs must be in the submission. Anything beyond the abstract, the references, and those ten pages is read at the committee's discretion. Single column, readable fonts such as 11-point, about 1-inch margins. Track A and Track B are separate HotCRP sites. Confirm the year.

| Skill | What it does |
|---|---|
| [icalp-topic-selection](skills/icalp-topic-selection/) | Use when deciding whether a paper belongs at ICALP rather than STOC, FOCS, or SODA. Tests the claim against what ICALP reviews. Does not audit the PDF or write a response. |
| [icalp-workflow](skills/icalp-workflow/) | Use when ordering an ICALP paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [icalp-writing-style](skills/icalp-writing-style/) | Use when revising sentences for an ICALP reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [icalp-related-work](skills/icalp-related-work/) | Use when writing ICALP related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [icalp-experiments](skills/icalp-experiments/) | Use when choosing the evidence for one ICALP claim. Does not fill the submission form or write the response. |
| [icalp-reproducibility](skills/icalp-reproducibility/) | Use when recording the proof, split, or command behind an ICALP result. Marks anything not yet done as planned. Does not invent a number. |
| [icalp-supplementary](skills/icalp-supplementary/) | Use when splitting an ICALP paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [icalp-artifact](skills/icalp-artifact/) | Use when preparing an ICALP review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [icalp-submission](skills/icalp-submission/) | Use when auditing an ICALP PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [icalp-review-process](skills/icalp-review-process/) | Use when reading ICALP reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [icalp-author-response](skills/icalp-author-response/) | Use when ICALP has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [icalp-camera-ready](skills/icalp-camera-ready/) | Use after acceptance at ICALP to restore names and apply only the edits the response promised. Does not add a result. |
| [icalp-oral](skills/icalp-oral/) | Use when cutting an accepted ICALP paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [icalp-poster](skills/icalp-poster/) | Use when ICALP assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/icalp/skills/* ~/.claude/skills/
cp -R packs/icalp/skills/* ~/.agents/skills/
cp -R packs/icalp/skills/* ~/.gemini/config/skills/
```
