# RAID skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about RAID

These are RAID 2026 rules; the RAID 2027 site (30th edition, Chicago) said its call would be announced soon. RAID gives 20 LNCS pages before references, reviews double-blind with at least three reviewers, and states that there are no major or minor revision rounds, so the submitted version has to stand as it is. Authors may give talks, post preprints or disclose vulnerabilities during review. The call particularly encourages measurement studies, public tools and datasets, and experience papers.

Call: https://raid2026.org/call.html

Stored length: RAID 2026 (last cycle) allowed 20 pages in Springer LNCS format excluding references, with unlimited appendices at submission. Re-check for RAID 2027. Read on 2026-12-07 from the 2026 call.

| Skill | What it does |
|---|---|
| [raid-topic-selection](skills/raid-topic-selection/) | Use when deciding whether a security result on threats, detection, defence or measurement belongs at RAID, and in what shape, compared with the large security venues and workshops. Does not write the paper. |
| [raid-workflow](skills/raid-workflow/) | Use when planning the months before a RAID deadline through notification, camera-ready and the symposium, including measurement collection, disclosure and registration. Orders the work. Does not submit. |
| [raid-writing-style](skills/raid-writing-style/) | Use when drafting or tightening a RAID paper so that threat model, method, evaluation and limits are plain to a security reviewer working in LNCS pages. Revises prose. Does not check format compliance. |
| [raid-related-work](skills/raid-related-work/) | Use when positioning a RAID paper among attack, detection and measurement research, vulnerability databases and industry reports, while keeping a double-blind text. Builds comparisons. Does not fabricate sources. |
| [raid-experiments](skills/raid-experiments/) | Use when designing or auditing the evaluation of a RAID submission: detectors, defences, attacks or measurement, with base rates, adaptive attackers and ground truth. Advises on evidence. Does not run it. |
| [raid-reproducibility](skills/raid-reproducibility/) | Use when ensuring a RAID paper gives enough detail for others to repeat its experiments: environments, versions, sample hashes, collection dates and configurations. Checks completeness. Does not release anything. |
| [raid-supplementary](skills/raid-supplementary/) | Use when deciding what belongs in appendices or supplementary files of a RAID submission, which has no appendix page limit at submission but a total limit at camera-ready. Plans material. Does not upload. |
| [raid-artifact](skills/raid-artifact/) | Use when preparing tools, datasets, traces or exploit code to release with a RAID paper, including anonymity at submission and dual-use limits. Packaging guidance. Does not assume artifact badges. |
| [raid-submission](skills/raid-submission/) | Use when checking a RAID PDF before upload for page limit, LNCS format, double-blind anonymity, ethics discussion and originality. Runs a sweep and reports. Does not modify or submit the paper. |
| [raid-review-process](skills/raid-review-process/) | Use when explaining RAID peer review, what reviewers weigh, what outcomes exist and how to read a decision. States published facts and labels advice. Does not forecast acceptance. |
| [raid-author-response](skills/raid-author-response/) | Use when an author wants to reply to RAID reviews, handle a chair query or an ethics question, or turn a rejection into a revision plan. Drafts text. Does not presume a rebuttal window. |
| [raid-camera-ready](skills/raid-camera-ready/) | Use when preparing the final RAID version after acceptance: LNCS total page limit, deanonymisation, registration, presentation duty and disclosure updates. Checks readiness. Does not transfer rights. |
| [raid-oral](skills/raid-oral/) | Use when preparing a RAID conference talk for an audience of attack and defence researchers and practitioners. Suggests structure from the last program. Does not build slides or fix an official duration. |
| [raid-poster](skills/raid-poster/) | Use when preparing a RAID poster submission or the printed poster, either new work or a recently published paper. Applies the last poster call. Does not submit. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/raid/skills/* ~/.claude/skills/
cp -R packs/raid/skills/* ~/.agents/skills/
cp -R packs/raid/skills/* ~/.gemini/config/skills/
```
