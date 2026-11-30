# FAST skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about FAST

Two deadlines a year with no separate abstract deadline, an author response of 1000 words under a hard limit, and a one-shot revision that moves to the next deadline. Short and deployed-systems papers carry a title prefix and a checkbox. Shepherding follows acceptance, and each paper needs its own full-price registration.

Call: https://www.usenix.org/conference/fast27/call-for-papers

Stored length: 12 pages for a long paper and 6 for a short one, excluding references. Read on 2026-11-29 from the 2027 call.

| Skill | What it does |
|---|---|
| [fast-topic-selection](skills/fast-topic-selection/) | Use when deciding whether storage work fits FAST, as long, short, or deployed-systems paper. Tests what happens to the data over time. Does not format the PDF. |
| [fast-workflow](skills/fast-workflow/) | Use when planning a FAST submission across spring and fall deadlines, response days, shepherding, one-shot revision, and artifacts. Orders hardware and aging work first. Does not write. |
| [fast-writing-style](skills/fast-writing-style/) | Use when writing FAST prose: failure first, mechanism on the write and read paths, drawbacks in the open. Handles USENIX wording for anonymity. Does not check layout. |
| [fast-related-work](skills/fast-related-work/) | Use when writing FAST related work and the disclosures around it: workshop versions, arXiv, rapid resubmission. Compares designs by where the cost goes. Does not run systems. |
| [fast-experiments](skills/fast-experiments/) | Use when designing FAST evaluation on devices, file systems, caches, distributed stores, or production data. Covers steady state, aging, crashes, and tails. Does not file records. |
| [fast-reproducibility](skills/fast-reproducibility/) | Use when logging device state, aging, and traces behind FAST numbers. Makes a run repeatable on worn hardware. Does not package for evaluators. |
| [fast-supplementary](skills/fast-supplementary/) | Use when fitting FAST papers into 12 or 6 pages with an optional separate supplement reviewers may skip. Applies the 10-point rule to figures and references. Does not build artifacts. |
| [fast-artifact](skills/fast-artifact/) | Use when preparing FAST artifact evaluation, with its short gap after acceptance, three badges, README sections, and two-page appendix. Does not alter the paper's claims. |
| [fast-submission](skills/fast-submission/) | Use when auditing a FAST PDF and form. Checks letter size, 10-point text, 12 or 6 pages, prefixes with checkboxes, double-blind rules, and two-year conflicts. Does not judge the idea. |
| [fast-review-process](skills/fast-review-process/) | Use when a FAST early rejection, reviews, or decision arrives. Explains response eligibility, shepherding, and one-shot revision timing. Does not write the response. |
| [fast-author-response](skills/fast-author-response/) | Use when writing the FAST response of at most 1000 words, enforced as a hard limit. Allows corrections, answers, clarifications, and requested data. Does not add unrequested work. |
| [fast-camera-ready](skills/fast-camera-ready/) | Use after FAST acceptance. Works with the shepherd, the USENIX final paper rules, consent forms, badges, and registration per paper. Does not extend results. |
| [fast-oral](skills/fast-oral/) | Use when preparing a FAST talk of 20 minutes including questions on your own laptop. Uses the published presenter rules and a timeline of one operation. Does not make posters. |
| [fast-poster](skills/fast-poster/) | Use when planning a FAST work-in-progress or poster. The call mentions poster sessions and lists WiP and poster chairs, but gives no rules yet. Does not shorten talks. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/fast/skills/* ~/.claude/skills/
cp -R packs/fast/skills/* ~/.agents/skills/
cp -R packs/fast/skills/* ~/.gemini/config/skills/
```
