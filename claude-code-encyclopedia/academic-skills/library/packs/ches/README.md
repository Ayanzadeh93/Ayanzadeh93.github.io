# CHES skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about CHES

A journal, TCHES, with four deadlines a year and five outcomes. Appendices count in the 20 pages and come before the bibliography. Long Papers need approval a week earlier. A rejected paper needs approval to return, normally a year later. The LaTeX class changes from issue 2027/3. Two artifact badges, chosen by the reviewers.

Call: https://ches.iacr.org/2027/callforpapers.php

Stored length: 20 pages including figures, tables and appendices, excluding the bibliography. Long Papers up to 40 with pre-approval. Read on 2026-11-30 from the 2027 call.

| Skill | What it does |
|---|---|
| [ches-topic-selection](skills/ches-topic-selection/) | Use when deciding whether work on cryptographic implementations, attacks, countermeasures, or tools fits CHES, as article, SoK, or Long Paper, and in which issue. Does not draft. |
| [ches-workflow](skills/ches-workflow/) | Use when planning a TCHES submission with lab time, disclosure, four issues a year, five outcomes and their clocks, artifacts, and the September conference. Does not write. |
| [ches-writing-style](skills/ches-writing-style/) | Use when writing TCHES text for cryptographers and engineers: adversary, target, measurement, claim with numbers of traces or cycles, and an introduction for a non-specialist. Does not trim. |
| [ches-related-work](skills/ches-related-work/) | Use when comparing implementations, attacks, and countermeasures across targets fairly for TCHES, with ePrints, own work anonymous, and rejected predecessors declared. Does not measure. |
| [ches-experiments](skills/ches-experiments/) | Use when designing CHES experiments: leakage assessment, attack success, faults, hardware cost, benchmarks, PUF and TRNG statistics, and formal tools, with several devices. Does not publish. |
| [ches-reproducibility](skills/ches-reproducibility/) | Use when recording traces, setups, bitstreams, builds, and randomness for TCHES work so that a rebuttal or a major revision one or two issues later can be served. Does not release. |
| [ches-supplementary](skills/ches-supplementary/) | Use when fitting a TCHES paper into 20 pages that include appendices, requesting a Long Paper, and preparing separate supplementary files and revision bundles. Does not cut evidence. |
| [ches-artifact](skills/ches-artifact/) | Use when preparing the CHES artifact after acceptance for Available or Functional, including hardware, attacks, and data, for archiving by IACR. Does not change scientific claims. |
| [ches-submission](skills/ches-submission/) | Use when auditing a TCHES submission: class for the issue, 20 pages with appendices before the bibliography, anonymity in files and traces, title marks, approvals, conflicts, presence. Does not edit. |
| [ches-review-process](skills/ches-review-process/) | Use when a TCHES rebuttal opens or one of five outcomes arrives. Chooses among shepherding, the two-issue revision window, approvals, and the one-year wait. Does not write. |
| [ches-author-response](skills/ches-author-response/) | Use when writing the TCHES rebuttal in its six days, the requirement document of a major revision, or a mail that asks approval to resubmit. Uses stored sessions. Does not promise silicon. |
| [ches-camera-ready](skills/ches-camera-ready/) | Use after TCHES acceptance or a minor revision: shepherd, extra page, names, binding author list, AI disclosure, publication-ready typesetting, presence in Cancún. Does not add science. |
| [ches-oral](skills/ches-oral/) | Use when preparing a CHES talk for hardware people and cryptographers in Cancún: the four lines, one trace or one circuit, what remains, and disclosure. Does not assume a slot. |
| [ches-poster](skills/ches-poster/) | Use when showing cryptographic hardware work on a poster or bench demo, at CHES or a project day. A trace people can read and a safe demonstration. Does not invent a call. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/ches/skills/* ~/.claude/skills/
cp -R packs/ches/skills/* ~/.agents/skills/
cp -R packs/ches/skills/* ~/.gemini/config/skills/
```
