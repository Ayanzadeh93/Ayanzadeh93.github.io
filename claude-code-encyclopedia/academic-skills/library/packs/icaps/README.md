# ICAPS skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as a planning or scheduling result, and mark it long or short at submission. A general learning paper that uses a planner as one baseline belongs at an ML venue. ICAPS is not AAAI, even though it uses the AAAI kit.

Call: https://icaps27.icaps-conference.org/calls/cfp/

Stored length: ICAPS 2027: long papers are 8 pages plus references. Short papers are 4 pages plus references. Use the AAAI-27 author kit, but use these page limits, not AAAI's 7-page rule. The AAAI reproducibility checklist is not required. A paper is over length if anything other than references and the optional ethical-impact statement appears on page 9 of a long paper or page 5 of a short paper. Over-length papers are rejected without review. Supplementary material is separate and does not count. Each author may be on at most 10 submissions, long and short and both tracks together. Confirm the year.

| Skill | What it does |
|---|---|
| [icaps-topic-selection](skills/icaps-topic-selection/) | Use when deciding whether a paper belongs at ICAPS rather than AAAI, IJCAI, or ICAPS's own short-paper track. Tests the claim against what ICAPS reviews. Does not audit the PDF or write a response. |
| [icaps-workflow](skills/icaps-workflow/) | Use when ordering an ICAPS paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [icaps-writing-style](skills/icaps-writing-style/) | Use when revising sentences for an ICAPS reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [icaps-related-work](skills/icaps-related-work/) | Use when writing ICAPS related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [icaps-experiments](skills/icaps-experiments/) | Use when choosing the evidence for one ICAPS claim. Does not fill the submission form or write the response. |
| [icaps-reproducibility](skills/icaps-reproducibility/) | Use when recording the proof, split, or command behind an ICAPS result. Marks anything not yet done as planned. Does not invent a number. |
| [icaps-supplementary](skills/icaps-supplementary/) | Use when splitting an ICAPS paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [icaps-artifact](skills/icaps-artifact/) | Use when preparing an ICAPS review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [icaps-submission](skills/icaps-submission/) | Use when auditing an ICAPS PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [icaps-review-process](skills/icaps-review-process/) | Use when reading ICAPS reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [icaps-author-response](skills/icaps-author-response/) | Use when ICAPS has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [icaps-camera-ready](skills/icaps-camera-ready/) | Use after acceptance at ICAPS to restore names and apply only the edits the response promised. Does not add a result. |
| [icaps-oral](skills/icaps-oral/) | Use when cutting an accepted ICAPS paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [icaps-poster](skills/icaps-poster/) | Use when ICAPS assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/icaps/skills/* ~/.claude/skills/
cp -R packs/icaps/skills/* ~/.agents/skills/
cp -R packs/icaps/skills/* ~/.gemini/config/skills/
```
