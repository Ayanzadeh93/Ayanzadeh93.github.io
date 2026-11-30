# ECOOP skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ECOOP

No page limit on submissions and a hard 25-page LIPIcs limit on the final paper. Four named categories. Responses have no length limit. Supplementary material may weigh in the assessment. Authors agree to a reserve reviewer policy. System names are not changed for anonymity.

Call: https://2027.ecoop.org/track/ecoop-2027-technical-papers

Stored length: No limit at submission. Camera-ready at most 25 pages in LIPIcs format, not including references. Read on 2026-11-30 from the 2027 call.

| Skill | What it does |
|---|---|
| [ecoop-topic-selection](skills/ecoop-topic-selection/) | Use when deciding whether programming languages work belongs at ECOOP and in which of its four categories: research, replication, experience, or pearl and brave new idea. Does not draft. |
| [ecoop-workflow](skills/ecoop-workflow/) | Use when planning an ECOOP paper over its two rounds, response window, revision path, artifact dates, and the 25-page camera-ready. Includes the Round 2 calendar. Does not write. |
| [ecoop-writing-style](skills/ecoop-writing-style/) | Use when writing ECOOP prose: motivating programs, calculi introduced by need, theorems read aloud, tools described by task, each by category. Does not cut pages. |
| [ecoop-related-work](skills/ecoop-related-work/) | Use when comparing an ECOOP paper with other languages, calculi, tools, or a replicated study, including your own past systems under double-anonymous rules. Does not evaluate. |
| [ecoop-experiments](skills/ecoop-experiments/) | Use when designing evidence for an ECOOP paper: corpora of real programs, proofs and mechanization, performance, user studies, replications. Does not decide the category. |
| [ecoop-reproducibility](skills/ecoop-reproducibility/) | Use when keeping programs, corpora, proofs, and benchmark runs repeatable for an ECOOP paper until revision and artifact. Records toolchains and proof state. Does not package. |
| [ecoop-supplementary](skills/ecoop-supplementary/) | Use when preparing ECOOP supplementary material and planning the cut from an unlimited submission to 25 LIPIcs pages. Anonymous, self-explaining, worth opening. Does not package for evaluation. |
| [ecoop-artifact](skills/ecoop-artifact/) | Use when preparing an accepted ECOOP paper's artifact for Functional, Reusable, and Available, with Docker or VM image, DARTS description, and a ten-minute run. Does not alter the paper. |
| [ecoop-submission](skills/ecoop-submission/) | Use when auditing an ECOOP submission on HotCRP: category, permitted layout, double anonymity, supplement, conflicts, reserve reviewer, AI policy. Does not edit content. |
| [ecoop-review-process](skills/ecoop-review-process/) | Use when ECOOP reviews, a response window, or one of three outcomes arrive, including a revision that can return at any later round. Plans the next step. Does not write replies. |
| [ecoop-author-response](skills/ecoop-author-response/) | Use when writing an ECOOP response, which has no length limit, or the cover note of a revision. Orders by truth, answers with programs and pointers. Does not run new studies. |
| [ecoop-camera-ready](skills/ecoop-camera-ready/) | Use after ECOOP acceptance to produce the LIPIcs version within 25 pages excluding references, restore identity, connect the artifact, and plan TOPLAS. Does not add results. |
| [ecoop-oral](skills/ecoop-oral/) | Use when preparing an ECOOP talk in Turin: one program, the rule that changes, what programmers may rely on, what they lose. Does not assume a slot length. |
| [ecoop-poster](skills/ecoop-poster/) | Use when showing ECOOP work as a poster or demo, for example at one of its co-located workshops. Lets people write a program and see the answer. Does not invent a track. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/ecoop/skills/* ~/.claude/skills/
cp -R packs/ecoop/skills/* ~/.agents/skills/
cp -R packs/ecoop/skills/* ~/.gemini/config/skills/
```
