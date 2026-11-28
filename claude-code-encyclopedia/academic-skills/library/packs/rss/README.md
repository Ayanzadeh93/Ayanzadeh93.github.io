# RSS skills

CORE 2026 rank: not A*, A, or B. See [by rank](../by-rank/) for why. The rank is not a submission rule.

RSS skills for a falsifiable robotics result. The standing author page sets no page cap. The template stays unmodified, fonts are embedded, and there are no page numbers.

Call: https://roboticsconference.org/information/authorinfo

| Skill | What it does |
|---|---|
| [rss-artifact](skills/rss-artifact/) | Use when preparing RSS code or a demo for review and for a later public release. Names a license before the paper promises a release. Does not audit fonts in the PDF. |
| [rss-author-response](skills/rss-author-response/) | Use when RSS has opened an author response. Answers challenges to the claim with evidence already in hand. Does not add a new result or assume a CVPR page limit. |
| [rss-camera-ready](skills/rss-camera-ready/) | Use after an RSS acceptance to produce the proceedings PDF. Restores author information the review copy removed, keeps the template unmodified, and embeds fonts. Does not add a new result. |
| [rss-experiments](skills/rss-experiments/) | Use when choosing RSS evidence for one falsifiable robotics claim. Covers what would disprove the claim, the comparison, and what a demo paper still has to show. Does not write the PDF. |
| [rss-oral](skills/rss-oral/) | Use when turning an accepted RSS paper into a talk. States the falsifiable claim and one result inside the assigned slot. Does not design the demo booth. |
| [rss-poster](skills/rss-poster/) | Use when RSS assigns a poster or a demo station. Confirms the format before printing, and keeps the falsifiable claim readable. Does not build the talk. |
| [rss-related-work](skills/rss-related-work/) | Use when writing RSS related work. Keeps the closest robotic result, including ones that contradict the claim, and does not hide self-citations. Does not survey all of machine learning. |
| [rss-reproducibility](skills/rss-reproducibility/) | Use when recording the platform, trial count, and command behind an RSS result. Marks a single demo as a demo. Does not promise a public release the license does not allow. |
| [rss-review-process](skills/rss-review-process/) | Use when reading RSS reviews before any rewrite. Separates a challenge to the claim from a request for a different paper. Does not draft the response. |
| [rss-submission](skills/rss-submission/) | Use when auditing an RSS PDF before upload. Checks an unmodified template, embedded fonts, no page numbers, and that a long paper is long for a reason. Does not invent a page cap. |
| [rss-supplementary](skills/rss-supplementary/) | Use when an RSS paper points at a demo, a website, or an extra file. Keeps the falsifiable claim in the PDF. Does not let the supplement carry the only result. |
| [rss-topic-selection](skills/rss-topic-selection/) | Use when deciding whether a paper belongs at RSS rather than ICRA, IROS, or CoRL. Tests that the claim is a scientific result about robots, not a systems demo with no question. Does not audit the PDF. |
| [rss-workflow](skills/rss-workflow/) | Use when ordering an RSS paper from a falsifiable claim to the PDF. Does not treat a missing page cap as permission to submit a long, repetitive manuscript. |
| [rss-writing-style](skills/rss-writing-style/) | Use when revising RSS prose. Leads with a falsifiable claim and cuts repetition, because RSS has no page cap and still rejects verbose papers. Does not check fonts or page numbers. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/rss/skills/* ~/.claude/skills/
cp -R packs/rss/skills/* ~/.agents/skills/
cp -R packs/rss/skills/* ~/.gemini/config/skills/
```
