# ESOP skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ESOP

Part of ETAPS, so two pages of rules apply. Three categories with two different limits. Only round 1 can be revised, and a round 1 rejection closes round 2. A data availability statement before the references is mandatory. Artifacts may come with a short report printed in the proceedings. Gold open access without a charge to the authors.

Call: https://etaps.org/2027/conferences/esop/

Stored length: Research papers have no limit at submission and 25 LNCS pages in the final version. Experience reports and fresh perspectives have 15 LNCS pages both times. Bibliography excluded. Read on 2026-11-30 from the 2027 call.

| Skill | What it does |
|---|---|
| [esop-topic-selection](skills/esop-topic-selection/) | Use when deciding whether work on programming languages and systems fits ESOP, which of three categories it is, and which round. Compares with the sister ETAPS conferences. Does not draft. |
| [esop-workflow](skills/esop-workflow/) | Use when planning an ESOP paper from draft through two rounds, rebuttal days, the short January, artifact, and attendance in Copenhagen. Marks firm dates. Does not write. |
| [esop-writing-style](skills/esop-writing-style/) | Use when writing ESOP prose that joins theory to practice: intuition before definition, hard case shown, honest scope, each by category. Places the data statement. Does not format. |
| [esop-related-work](skills/esop-related-work/) | Use when placing an ESOP paper among calculi, logics, models, and tools, with translations, separating examples, and sister-conference literature. Anonymous. Does not prove. |
| [esop-experiments](skills/esop-experiments/) | Use when choosing evidence for an ESOP paper: proofs and mechanization, case studies by others, performance, usability of a logic, and the critical evaluation of a report. Does not log runs. |
| [esop-reproducibility](skills/esop-reproducibility/) | Use when keeping proofs, rule definitions, benchmarks, and examples of an ESOP paper in step with the text until the final version and archive. Writes the data statement's facts. Does not package. |
| [esop-supplementary](skills/esop-supplementary/) | Use when fitting an ESOP paper to 25 or 15 LNCS pages, deciding what a separate appendix holds, and counting what is excluded. Does not write or prove. |
| [esop-artifact](skills/esop-artifact/) | Use when preparing the voluntary ESOP artifact after acceptance, aiming at the ETAPS badges, and deciding on the five-page artifact report in the proceedings. Does not change the paper. |
| [esop-submission](skills/esop-submission/) | Use when auditing an ESOP file and EasyChair form: category, layout, 15-page checks, double-blind wording, data statement, conflicts, no parallel ETAPS submission. Does not revise. |
| [esop-review-process](skills/esop-review-process/) | Use when ESOP reviews or one of its outcomes arrive. Separates round 1 with revision from the final round 2, and reads doubts on soundness and originality. Does not draft the rebuttal. |
| [esop-author-response](skills/esop-author-response/) | Use when writing the ESOP rebuttal in its three days or the change list for a round 1 revision. Puts soundness first and separates yes, no, and open. Does not extend results. |
| [esop-camera-ready](skills/esop-camera-ready/) | Use after ESOP acceptance to bring a paper into LNCS at 25 or 15 pages, complete the data availability statement, and meet open access and attendance terms. Does not prove more. |
| [esop-oral](skills/esop-oral/) | Use when preparing an ESOP talk at ETAPS in Copenhagen before an audience drawn from four conferences. Teaches one idea and one hard case. Does not assume a time slot. |
| [esop-poster](skills/esop-poster/) | Use when bringing ESOP work to the ETAPS poster or tool demo sessions, or a satellite workshop. Explains one construction to passers-by from four fields. Does not invent size rules. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/esop/skills/* ~/.claude/skills/
cp -R packs/esop/skills/* ~/.agents/skills/
cp -R packs/esop/skills/* ~/.gemini/config/skills/
```
