# CoNEXT skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about CoNEXT

CoNEXT papers are articles of the PACMNET journal, presented at the conference. There are two deadlines a year, an early reject, and a one-shot major revision judged by the same reviewers. A paper rejected at any stage cannot return to any CoNEXT deadline for 12 months after its first submission. An ethics statement is mandatory, and from 2027 the bibliography source is submitted too.

Call: https://conferences.sigcomm.org/co-next/2027/#!/cfp

Stored length: 16 pages for a long paper plus up to 4 of appendix, and 10 for a short paper plus up to 2, in single-column `acmsmall` at 10pt, with unlimited references. Read on 2026-11-29 from the 2027 call.

| Skill | What it does |
|---|---|
| [conext-topic-selection](skills/conext-topic-selection/) | Use when deciding whether work belongs at CoNEXT, as a long or short paper, and at which of the two PACMNET deadlines. Tests the networking message. Does not write or format the paper. |
| [conext-workflow](skills/conext-workflow/) | Use when scheduling a CoNEXT paper through a round, early reject, and a possible one-shot revision. Tracks the 12-month lock and the opt-ins due before upload. Does not draft content. |
| [conext-writing-style](skills/conext-writing-style/) | Use when writing or tightening CoNEXT prose for PACMNET readers. Frames the problem on a path, states who deploys, and drafts the ethics statement. Does not compute page limits. |
| [conext-related-work](skills/conext-related-work/) | Use when comparing with prior networking work for CoNEXT and preparing references that will be machine-checked. Covers refutations and self-citation. Does not choose experiments. |
| [conext-experiments](skills/conext-experiments/) | Use when designing CoNEXT evidence on testbeds, emulation, simulation, or the live Internet. Lists what each setting can and cannot show. Does not cover archival. |
| [conext-reproducibility](skills/conext-reproducibility/) | Use when recording CoNEXT runs so that a revision two months later can extend them. Covers captures, time, topology, and privacy. Does not assemble the badge artifact. |
| [conext-supplementary](skills/conext-supplementary/) | Use when dividing a CoNEXT paper between counted pages and appendix. Applies the long and short limits, the artifact summary, and AI disclosure that live in the appendix. Does not write them. |
| [conext-artifact](skills/conext-artifact/) | Use when promising, packaging, or submitting a CoNEXT artifact. Separates the summary every releasing paper needs from the optional ACM badges with an early opt-in. Does not log experiments. |
| [conext-submission](skills/conext-submission/) | Use when auditing a CoNEXT PDF, bbl, and form before registration or upload. Checks length by type, acmsmall, anonymity, ethics, artifact summary, and opt-ins. Does not improve the science. |
| [conext-review-process](skills/conext-review-process/) | Use when a CoNEXT early reject, decision, or reviews arrive. Explains the three outcomes and what the 12-month lock allows. Does not write the cover letter. |
| [conext-author-response](skills/conext-author-response/) | Use when preparing the CoNEXT one-shot major revision package of revised paper, cover letter, and marked version. There is no pre-decision rebuttal. Does not run the new experiments. |
| [conext-camera-ready](skills/conext-camera-ready/) | Use after CoNEXT acceptance to prepare the PACMNET article. Keeps artifact promises that are checked, restores identity, and completes ACM steps. Does not add findings. |
| [conext-oral](skills/conext-oral/) | Use when preparing the CoNEXT talk for an article already in PACMNET. Follows one packet or session through the mechanism. Does not make slides for a poster. |
| [conext-poster](skills/conext-poster/) | Use when CoNEXT posters come up. Distinguishes a poster from a PACMNET paper, checks for a poster call, and lays one out. Does not cut a talk. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/conext/skills/* ~/.claude/skills/
cp -R packs/conext/skills/* ~/.agents/skills/
cp -R packs/conext/skills/* ~/.gemini/config/skills/
```
