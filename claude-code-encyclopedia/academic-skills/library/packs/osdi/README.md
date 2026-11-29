# OSDI skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Write the contribution as an operating-systems or systems-implementation result. A hardware-only result belongs at ISCA, MICRO, or HPCA. A networking-only measurement may belong at SIGCOMM or NSDI.

Call: https://www.usenix.org/conference/osdi27/call-for-papers

Stored length: OSDI 27 call: at most 12 single-spaced US Letter pages, including figures and tables, plus as many reference pages as you need. Not extra pages for an appendix. 10-point type on 12-point leading, Times or similar, two columns, text block 7 by 9 inches, columns 0.33 inches apart. Pages numbered. Figures readable in black and white. Papers that miss these rules are rejected without review, and the call says there is no extension to reformat. Accepted papers may use 14 pages plus references. Abstract registration is a separate deadline. Both deadlines are described as hard. Confirm the year.

| Skill | What it does |
|---|---|
| [osdi-topic-selection](skills/osdi-topic-selection/) | Use when deciding whether a paper belongs at OSDI rather than SOSP, ASPLOS, or NSDI. Tests the claim against what OSDI reviews. Does not audit the PDF or write a response. |
| [osdi-workflow](skills/osdi-workflow/) | Use when ordering an OSDI paper from a frozen claim to the upload, any response the call offers, and camera-ready. Does not write those files. |
| [osdi-writing-style](skills/osdi-writing-style/) | Use when revising sentences for an OSDI reviewer. Puts the claim on the first page. Does not count pages or strip the author block. |
| [osdi-related-work](skills/osdi-related-work/) | Use when writing OSDI related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to. |
| [osdi-experiments](skills/osdi-experiments/) | Use when choosing the evidence for one OSDI claim. Does not fill the submission form or write the response. |
| [osdi-reproducibility](skills/osdi-reproducibility/) | Use when recording the proof, split, or command behind an OSDI result. Marks anything not yet done as planned. Does not invent a number. |
| [osdi-supplementary](skills/osdi-supplementary/) | Use when splitting an OSDI paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap. |
| [osdi-artifact](skills/osdi-artifact/) | Use when preparing an OSDI review artifact and a later public release. Keeps identifying URLs out of an anonymous review PDF. |
| [osdi-submission](skills/osdi-submission/) | Use when auditing an OSDI PDF before upload. Checks the live call, the template, and anonymity. Does not write the paper. |
| [osdi-review-process](skills/osdi-review-process/) | Use when reading OSDI reviews before any rewrite. Separates a factual error from a preference. Does not draft the response. |
| [osdi-author-response](skills/osdi-author-response/) | Use when OSDI has opened an author response or a revision. Stays inside the posted limit and does not add a new claim. |
| [osdi-camera-ready](skills/osdi-camera-ready/) | Use after acceptance at OSDI to restore names and apply only the edits the response promised. Does not add a result. |
| [osdi-oral](skills/osdi-oral/) | Use when cutting an accepted OSDI paper into the assigned talk. Confirms the minutes before building slides. Does not design a poster. |
| [osdi-poster](skills/osdi-poster/) | Use when OSDI assigns a poster. Confirms the board before choosing a size. Does not build the talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/osdi/skills/* ~/.claude/skills/
cp -R packs/osdi/skills/* ~/.agents/skills/
cp -R packs/osdi/skills/* ~/.gemini/config/skills/
```
