# ESA skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ESA

ESA limits lines, not pages, at 500, counted by the socg-lipics-v2021 class. It has three tracks, A for theoretical analysis, E for experiments and algorithm engineering, and S for simpler or clearer proofs, possibly of known results. Review is single-blind, so names go on the paper. The appendix may hold a full version but is not published. No usable 2027 call was found on 7 December 2026 (the ALGO 2027 site was a placeholder), so every rule and date here is from ESA 2026 and must be re-checked.

Call: https://algo-conference.org/2026/esa/

Stored length: Submissions may not exceed 500 lines of text in socg-lipics-v2021, not counting front matter, references or a clearly marked appendix (2026 call, the latest published). Read on 2026-12-07 from the 2026 call.

| Skill | What it does |
|---|---|
| [esa-topic-selection](skills/esa-topic-selection/) | Use when deciding whether an algorithms result belongs at ESA and in which of Track A (theory), Track E (engineering and experiments) or Track S (simplicity), or at SODA, SEA, ALENEX, SOSA or ICALP instead. Gives track tests. Does not write. |
| [esa-workflow](skills/esa-workflow/) | Use when scheduling an ESA submission from result to on-site talk, with the abstract and paper deadlines, line budget, experiment runs and registration obligations. Gives a timeline. Does not do the research. |
| [esa-writing-style](skills/esa-writing-style/) | Use when writing ESA prose within the 500-line limit: abstract, introduction that shows merits and key ideas, theorem statements, experimental narrative or simplified proofs per track. Gives patterns. Does not count lines. |
| [esa-related-work](skills/esa-related-work/) | Use when positioning an ESA paper against previous bounds, competing implementations or earlier proofs, with single-blind self-citation and dual-submission limits. Gives comparison formats. Does not search for you. |
| [esa-experiments](skills/esa-experiments/) | Use when designing or auditing experiments for an ESA Track E paper or a Track A paper with an implementation: instances, baselines, measurement, variance, profiling and conclusions. Gives a protocol. Does not run your code. |
| [esa-reproducibility](skills/esa-reproducibility/) | Use when making an ESA paper's results checkable: proofs complete in a full version for Tracks A and S, pinned code, data and scripts for Track E. Gives an audit. Does not certify the results. |
| [esa-supplementary](skills/esa-supplementary/) | Use when organising the ESA appendix: what stays inside the 500 counted lines, what moves out, how to mark the appendix, and what survives publication. Gives placement rules. Does not shorten for you. |
| [esa-artifact](skills/esa-artifact/) | Use when releasing code, instances or certificates with an ESA paper, especially Track E: repository layout, build instructions, archiving and linking in LIPIcs. Gives packaging steps. Does not claim ESA evaluates artifacts. |
| [esa-submission](skills/esa-submission/) | Use when auditing an ESA PDF and EasyChair entry before the deadline: 500-line limit, socg-lipics-v2021 class, authors on title page, marked appendix, one track, conflicts. Runs checks. Does not edit. |
| [esa-review-process](skills/esa-review-process/) | Use when you want to understand how ESA judges submissions, what single-blind review and appendix discretion mean, which outcomes are possible and how to read reviews. Explains from the call. Does not predict scores. |
| [esa-author-response](skills/esa-author-response/) | Use when someone asks for an ESA rebuttal, or wants to answer ESA reviews: explains that the 2026 call describes none, and how to handle chair queries, post-decision revisions and resubmission notes. Does not invent a rebuttal channel. |
| [esa-camera-ready](skills/esa-camera-ready/) | Use when preparing the accepted ESA paper for LIPIcs: reviewer changes, line budget, metadata, public full version replacing the appendix, AI disclosure and registration. Gives a checklist. Does not know the chairs' final deadline. |
| [esa-oral](skills/esa-oral/) | Use when preparing an ESA talk at ALGO: a short slot in parallel sessions, one idea, a mixed algorithms audience, adapted by track. Gives a slide plan and timing from the 2026 programme. Does not set the official slot. |
| [esa-poster](skills/esa-poster/) | Use when making a poster from an ESA paper, for a lab event, summer school or any session that asks for one. Gives layouts for theory and engineering results. Does not assume ESA has posters. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/esa/skills/* ~/.claude/skills/
cp -R packs/esa/skills/* ~/.agents/skills/
cp -R packs/esa/skills/* ~/.gemini/config/skills/
```
