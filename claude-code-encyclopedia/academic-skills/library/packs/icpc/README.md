# ICPC skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about ICPC

ICPC 2027 meets 25 to 26 April 2027 in Dublin beside ICSE and changes its rules by track. Research and ERA are double-anonymous, while Replications and Negative Results (RENE) and Tool Demonstration are not. The research call screens for hallucinated or unverifiable references, data and results, and counts appendices inside the 10 pages. On 2026-12-07 the Research, ERA and Tool deadlines have passed; RENE and Journal First are still open.

Call: https://conf.researchr.org/track/icpc-2027/icpc-2027-research-track

Stored length: Research papers are up to 10 pages of main text including appendices plus 2 pages of references only, in 10pt IEEEtran conference format; ERA and tool papers are 4 plus 1, and RENE is 10 plus 2 or 4 plus 1. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [icpc-topic-selection](skills/icpc-topic-selection/) | Use when deciding if a study or tool is a program comprehension contribution and which ICPC track should carry it, or whether ICSME, SANER, MSR, ICSE or an education venue is a better home. Does not draft. |
| [icpc-workflow](skills/icpc-workflow/) | Use when planning dates and owners for an ICPC 2027 submission or camera-ready, knowing which track windows have closed and which remain open as of December 2026. Does not write prose. |
| [icpc-writing-style](skills/icpc-writing-style/) | Use when drafting or tightening an ICPC paper so the comprehension question, constructs, tasks and effect sizes are legible to software engineering reviewers. Does not run analyses or check format. |
| [icpc-related-work](skills/icpc-related-work/) | Use when building the related work and novelty argument of an ICPC paper across comprehension theory, empirical studies, tools and newer LLM studies, while keeping self-citation anonymous. Does not invent citations. |
| [icpc-experiments](skills/icpc-experiments/) | Use when designing or auditing the evidence for an ICPC paper: human studies of comprehension, tool evaluations, LLM-assisted comprehension and mining analyses. Does not collect data or approve ethics. |
| [icpc-reproducibility](skills/icpc-reproducibility/) | Use when preparing an ICPC study or tool so others can rerun it: data availability under the open science policy, pinned environments, model outputs and anonymized human data. Does not host files. |
| [icpc-supplementary](skills/icpc-supplementary/) | Use when deciding what goes in the ICPC paper versus supplementary upload or anonymous repository, given that appendices count against the page limit. Does not package code. |
| [icpc-artifact](skills/icpc-artifact/) | Use when preparing the code, data or tool behind an ICPC paper, including the public availability duty for tool demos and artifact links for replications. Does not claim badges. |
| [icpc-submission](skills/icpc-submission/) | Use when auditing an ICPC 2027 PDF and HotCRP entry by track: page limits, IEEEtran options, appendices, anonymity or the lack of it, AI disclosure and reference checks. Does not edit the paper. |
| [icpc-review-process](skills/icpc-review-process/) | Use when simulating or interpreting ICPC peer review, criteria by track, reviewer counts and desk rejection risks, before or after reviews arrive. Does not guess scores or acceptance odds. |
| [icpc-author-response](skills/icpc-author-response/) | Use when an author asks about rebuttal at ICPC, or must handle reviews, a chair query about unverifiable material, or resubmission after rejection. Does not assume a response period exists. |
| [icpc-camera-ready](skills/icpc-camera-ready/) | Use when preparing the accepted ICPC paper: extra page, de-anonymizing, disclosure, data release, ORCID, registration and publication date. Does not sign rights forms. |
| [icpc-oral](skills/icpc-oral/) | Use when building the talk for an accepted ICPC paper, journal-first slot or tool demo, with a code example the room can actually read. Does not make slides or invent time limits. |
| [icpc-poster](skills/icpc-poster/) | Use when an ICPC author wants a poster or a handout for a hallway or demo conversation. Does not assume ICPC 2027 has a poster session or a board size. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/icpc/skills/* ~/.claude/skills/
cp -R packs/icpc/skills/* ~/.agents/skills/
cp -R packs/icpc/skills/* ~/.gemini/config/skills/
```
