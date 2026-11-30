# Middleware skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about Middleware

Four decisions are possible, including a minor revision in the same cycle and a major revision for the next, and a rejection closes the conference for a year. The subtitle states paper type, cycle, and submission number. Type is 9 point. An ethics section is required for some papers and an AI section for others, both outside the limit.

Call: https://middleware-conf.github.io/2027/call-for-papers/

Stored length: 12 pages for research and experimentation and deployment papers and 6 for big ideas papers, excluding references and the AI and ethics mentions. Read on 2026-11-29 from the 2027 call.

| Skill | What it does |
|---|---|
| [middleware-topic-selection](skills/middleware-topic-selection/) | Use when deciding whether distributed systems work fits Middleware and which of its three paper types it is. Tests the abstraction offered to someone above. Does not format. |
| [middleware-workflow](skills/middleware-workflow/) | Use when planning a Middleware paper over the winter or summer cycle, early rejection, rebuttal, and the two kinds of revision. Keeps the one-year lock in view. Does not draft. |
| [middleware-writing-style](skills/middleware-writing-style/) | Use when writing Middleware prose around an interface, its users, and its price, for each of the three types. Places AI and ethics text as required. Does not trim. |
| [middleware-related-work](skills/middleware-related-work/) | Use when comparing Middleware papers by contract and placement, keeping essential self-references and no pointers to preprints. Does not evaluate. |
| [middleware-experiments](skills/middleware-experiments/) | Use when designing Middleware evaluation: applications above, platforms below, overload, failure, and price of the abstraction. Covers LLM serving and agents. Does not log runs. |
| [middleware-reproducibility](skills/middleware-reproducibility/) | Use when keeping Middleware experiments repeatable across clouds, clusters, and versions for revisions months later. Records deployments, quotas, and prices. Does not package. |
| [middleware-supplementary](skills/middleware-supplementary/) | Use when fitting a Middleware paper into 12 or 6 pages at 9 point. Counts appendices in and references, AI, and ethics sections out, and orders the parts. Does not write them. |
| [middleware-artifact](skills/middleware-artifact/) | Use when preparing anonymous links for Middleware review or the Artifact Availability evaluation after acceptance. Makes a distributed system runnable by one person. Does not change the claims. |
| [middleware-submission](skills/middleware-submission/) | Use when auditing a Middleware PDF and HotCRP entry. Checks the subtitle with type, cycle, and number, 9 point, 12 or 6 counted pages, double anonymity, and the required sections. Does not edit content. |
| [middleware-review-process](skills/middleware-review-process/) | Use when Middleware sends an early rejection, reviews, or one of four decisions. Maps each to its clock and its lock. Does not write replies. |
| [middleware-author-response](skills/middleware-author-response/) | Use when writing the Middleware rebuttal or the cover for a minor or major revision. Answers by contract line and maps every revision task. Does not add features. |
| [middleware-camera-ready](skills/middleware-camera-ready/) | Use after Middleware acceptance in either cycle. Restores names, keeps AI and ethics sections, and arranges fee, badge, and in-person presentation. Does not extend the study. |
| [middleware-oral](skills/middleware-oral/) | Use when preparing a Middleware talk for a single-track audience. Performs the contract live or recorded: without, with, and when it breaks. Does not design posters. |
| [middleware-poster](skills/middleware-poster/) | Use when a Middleware poster or demo is planned. The call says the program has posters and demonstrations, with no rules published yet. Does not cover talks. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/middleware/skills/* ~/.claude/skills/
cp -R packs/middleware/skills/* ~/.agents/skills/
cp -R packs/middleware/skills/* ~/.gemini/config/skills/
```
