# ICS skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ICS

No appendices at all, two cycles of which a paper may use one, conflicts reaching back four years, and immediate rejection for contacting committee members about a paper. References to your own work must not be omitted or anonymized. Other meetings share the acronym, so check that the page says International Conference on Supercomputing.

Call: https://dipsa-qub.github.io/ICS2026-webpage/for-authors/information.html

Stored length: 11 pages of two-column text plus unlimited references, with no appendices. Read on 2026-11-29 from the 2026 call.

| Skill | What it does |
|---|---|
| [ics-topic-selection](skills/ics-topic-selection/) | Use when deciding whether a performance paper fits ICS, the ACM International Conference on Supercomputing, rather than a neighbour. Tests the high-performance claim and picks a cycle. Does not edit the draft. |
| [ics-workflow](skills/ics-workflow/) | Use when planning an ICS submission around one of two cycles, a 3-day rebuttal, and a fixed author list. Sequences machines, measurements, and writing. Does not produce any of them. |
| [ics-writing-style](skills/ics-writing-style/) | Use when writing ICS prose that explains a performance result instead of announcing it. Covers model-first structure, machine description, and anonymous system names. Does not check layout. |
| [ics-related-work](skills/ics-related-work/) | Use when writing ICS related work and references under a rule that forbids omitting or anonymizing your own citations. Compares by mechanism and bound. Does not measure. |
| [ics-experiments](skills/ics-experiments/) | Use when designing ICS measurements on cores, GPUs, nodes, or simulators. Connects each claim to a bound, controls noise, and sets application evidence. Does not store logs. |
| [ics-reproducibility](skills/ics-reproducibility/) | Use when logging ICS performance runs so each bar can be regenerated and defended in a 3-day rebuttal. Captures environment, counters, and placement. Does not assemble a release. |
| [ics-supplementary](skills/ics-supplementary/) | Use when an ICS draft exceeds 11 pages. There is no appendix and no template change, so this decides what is cut, merged, or turned into a reference. Does not touch results. |
| [ics-artifact](skills/ics-artifact/) | Use when preparing code and data that accompany an ICS paper. The author pages describe no artifact evaluation, so this covers anonymity before acceptance and a useful release after. Does not alter claims. |
| [ics-submission](skills/ics-submission/) | Use when auditing an ICS PDF and HotCRP form. Checks sigconf without any change, 11 pages with no appendix, full self-citations, metadata, and four-year conflicts. Does not improve the argument. |
| [ics-review-process](skills/ics-review-process/) | Use when ICS reviews open before the 3-day rebuttal. Triages by bound, data at hand, and time to measure. Does not write the reply. |
| [ics-author-response](skills/ics-author-response/) | Use when writing the ICS rebuttal within its 3-day window. Leads with causes and recorded numbers and keeps anonymity. Does not add mechanisms. |
| [ics-camera-ready](skills/ics-camera-ready/) | Use after ICS acceptance to finalize the ACM paper. Restores names, adds promised measurements, and watches the fixed author list, publication date, and presence rule. Does not expand scope. |
| [ics-oral](skills/ics-oral/) | Use when presenting an ICS paper. Teaches the audience to predict the speedup, for a room that mixes architects, compiler people, and application scientists. Does not cover lightning talks. |
| [ics-poster](skills/ics-poster/) | Use when preparing an ICS early-career or student research poster. Applies the 2026 poster call with its 300-word abstract, one-slide lightning talk, and PDF deadline. Does not shorten a full paper. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/ics/skills/* ~/.claude/skills/
cp -R packs/ics/skills/* ~/.agents/skills/
cp -R packs/ics/skills/* ~/.gemini/config/skills/
```
