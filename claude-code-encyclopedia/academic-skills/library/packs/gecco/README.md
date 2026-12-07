# GECCO skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about GECCO

Papers go to a track, and each track may accept at most 40% of its full papers, rounded up. A 200-word abstract is due on 18 January 2027 and the paper on 25 January, both stated as non-extensible. New for 2027, runnable code is expected for papers where code is central. Wholesale generated text and hallucinated references can mean desk rejection. The call describes no rebuttal.

Call: https://gecco-2027.sigevo.org/Call-for-Papers

Stored length: Full papers are at most 8 pages excluding references. Poster-only papers are at most 4 pages including references. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [gecco-topic-selection](skills/gecco-topic-selection/) | Use when choosing a GECCO track and category for evolutionary or metaheuristic work: full paper, poster-only, or another venue. Tests the search contribution and the track fit. Does not draft. |
| [gecco-workflow](skills/gecco-workflow/) | Use when planning a GECCO cycle from abstract to camera-ready with the experiment budget fixed early, since independent runs set the schedule. Does not write. |
| [gecco-writing-style](skills/gecco-writing-style/) | Use when writing GECCO prose about algorithms: state the mechanism, why it should work, what budget and what statistics show it, in 8 pages. Does not format. |
| [gecco-related-work](skills/gecco-related-work/) | Use when comparing GECCO work with earlier operators and algorithms, especially old results under different names, and verifying every reference. Does not run experiments. |
| [gecco-experiments](skills/gecco-experiments/) | Use when designing GECCO benchmark studies: instance selection, evaluation budgets, tuning fairness, independent runs, non-parametric statistics and effect sizes. Does not write results. |
| [gecco-reproducibility](skills/gecco-reproducibility/) | Use when recording seeds, configurations, evaluation counts and versions so GECCO runs can be repeated, with the 2027 code pilot in mind. Does not package. |
| [gecco-supplementary](skills/gecco-supplementary/) | Use when moving proofs, full result tables, videos and parameter lists out of the 8 pages into anonymized GECCO supplementary material. Does not hide core claims there. |
| [gecco-artifact](skills/gecco-artifact/) | Use when packaging GECCO code to run for review under the 2027 pilot and to release after acceptance. One command reproduces a main result. Does not promise badges. |
| [gecco-submission](skills/gecco-submission/) | Use when auditing a GECCO PDF and the submission form: abstract first, 8 pages before references or 4 in total, acmart sigconf anonymous review, supplement and code. Does not edit. |
| [gecco-review-process](skills/gecco-review-process/) | Use when GECCO decisions arrive or to rehearse them: per-track double-blind review, stated criteria, a 40% cap on full papers per track, and poster offers. Does not write a response. |
| [gecco-author-response](skills/gecco-author-response/) | Use when a GECCO author wants to answer reviews: the 2027 call describes no rebuttal, so this plans legitimate follow-up, camera-ready fixes or resubmission. Does not invent a response phase. |
| [gecco-camera-ready](skills/gecco-camera-ready/) | Use after GECCO acceptance: restore authors, AI acknowledgments, ACM rights and open access charges, code link, registration by 10 May 2027. Does not change results. |
| [gecco-oral](skills/gecco-oral/) | Use when preparing a GECCO talk in Krakow: the search mechanism made visible, a fair comparison, and where it fails. Does not assume a slot length. |
| [gecco-poster](skills/gecco-poster/) | Use when presenting a GECCO poster-only or work-in-progress result: show the mechanism, state what is preliminary, and ask for the feedback that decides the full paper. Does not invent sizes. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/gecco/skills/* ~/.claude/skills/
cp -R packs/gecco/skills/* ~/.agents/skills/
cp -R packs/gecco/skills/* ~/.gemini/config/skills/
```
