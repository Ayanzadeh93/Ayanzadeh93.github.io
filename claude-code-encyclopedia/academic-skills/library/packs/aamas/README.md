# AAMAS skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about AAMAS

AAMAS 2027 (Hanoi, 3 to 7 May 2027) sorts every main-track paper into Proceedings, Findings or rejection from one submission, and Findings is opt-out. Each submission has to name a qualified author as a reciprocal reviewer. You pick one of eleven areas, and scope is checked. The main-track deadline was 8 October 2026, so on the read date this cycle is at the rebuttal and decision end, with the AAAI fast track, demonstrations and doctoral consortium still open.

Call: https://warwick.ac.uk/fac/sci/dcs/aamas2027/calls/call-for-main-track/

Stored length: Main-track papers are up to 8 pages, with any number of further pages for references, in the AAMAS 2027 LaTeX format. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [aamas-topic-selection](skills/aamas-topic-selection/) | Use when deciding whether work belongs at AAMAS, which of the eleven 2027 areas should take it, or whether a special track fits better than the main track. Tests for an agent claim. Does not write the paper. |
| [aamas-workflow](skills/aamas-workflow/) | Use when planning an AAMAS submission or running the days left in the 2027 cycle: OpenReview accounts, abstract, reciprocal reviewer, paper, rebuttal, camera-ready. Sets order and owners. Does not write text. |
| [aamas-writing-style](skills/aamas-writing-style/) | Use when drafting or tightening AAMAS prose: agent and environment definitions up front, the interaction protocol, solution concept, and claims scoped to the opponents and populations tested. Does not check format. |
| [aamas-related-work](skills/aamas-related-work/) | Use when positioning an AAMAS paper against agent literature, handling self-citation under double-blind review, concurrent preprints, and the dual-submission and thin-slicing rules. Does not run searches for you. |
| [aamas-experiments](skills/aamas-experiments/) | Use when designing or auditing evaluation for an AAMAS paper: opponents, population sizes, seeds, game and simulation baselines, LLM agent runs, user studies and statistics. Does not run code. |
| [aamas-reproducibility](skills/aamas-reproducibility/) | Use when making AAMAS results repeatable by a reviewer or later reader: environments, seeds, interaction logs, model versions, proofs, and disclosure of AI assistance in method design. Does not package the release. |
| [aamas-supplementary](skills/aamas-supplementary/) | Use when deciding what goes into the single AAMAS supplementary zip versus the 8 pages, keeping it under the size cap, anonymous, and ready to publish after acceptance. Does not review the science. |
| [aamas-artifact](skills/aamas-artifact/) | Use when preparing the public code, data, environment or technical appendix that an accepted AAMAS paper should cite, or an anonymous code bundle at review time. Does not claim any badge. |
| [aamas-submission](skills/aamas-submission/) | Use when running the last audit of an AAMAS main-track PDF, zip and OpenReview form: 8 pages plus references, double-blind, unmodified style, reciprocal reviewer, frozen metadata. Reports problems. Does not edit files. |
| [aamas-review-process](skills/aamas-review-process/) | Use when explaining how AAMAS 2027 judges a paper: double-blind review, area chairs, criteria, reciprocal reviewing, rebuttal, the Proceedings, Findings and reject outcomes, and fast tracks. Does not predict a score. |
| [aamas-author-response](skills/aamas-author-response/) | Use when writing an AAMAS rebuttal, or reusing reviews for a resubmission or the AAAI fast track response. Orders concerns, answers with evidence and keeps anonymity. Does not invent results. |
| [aamas-camera-ready](skills/aamas-camera-ready/) | Use when finalising an accepted AAMAS Proceedings, Findings, demo or consortium paper by its deadline: de-anonymise, cite the public supplement, keep length, licence and registration. Does not upload. |
| [aamas-oral](skills/aamas-oral/) | Use when preparing an AAMAS talk: one agent interaction the audience can follow, the setting stated early, results with uncertainty, and answers for questions across areas. Does not assume a slot length. |
| [aamas-poster](skills/aamas-poster/) | Use when designing an AAMAS poster or a demonstration station: a readable claim, the interaction diagram, one result, setup requests and QR links to the public supplement. Does not assume dimensions. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/aamas/skills/* ~/.claude/skills/
cp -R packs/aamas/skills/* ~/.agents/skills/
cp -R packs/aamas/skills/* ~/.gemini/config/skills/
```
