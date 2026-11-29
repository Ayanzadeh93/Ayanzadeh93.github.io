# BMVC skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

BMVC is a vision conference with its own kit and a smaller scale than CVPR. Do not submit a CVPR-formatted PDF unchanged.

Call: https://bmva.org/

| Skill | What it does |
|---|---|
| [bmvc-topic-selection](skills/bmvc-topic-selection/) | Use when deciding whether BMVC is the right venue. Names the sibling venues and the claim that does not belong here. |
| [bmvc-workflow](skills/bmvc-workflow/) | Use when ordering work toward BMVC. Hands off to the stage skill instead of writing the paper. |
| [bmvc-writing-style](skills/bmvc-writing-style/) | Use when revising prose for BMVC. Does not check the PDF page count. |
| [bmvc-related-work](skills/bmvc-related-work/) | Use when drafting related work for BMVC. Keeps the sibling venues and third-person self-citation. |
| [bmvc-experiments](skills/bmvc-experiments/) | Use when choosing evidence for a BMVC claim. Does not fill the submission form. |
| [bmvc-reproducibility](skills/bmvc-reproducibility/) | Use when recording the split, metric, and command behind a BMVC result. |
| [bmvc-supplementary](skills/bmvc-supplementary/) | Use when splitting a BMVC paper between the main file and extra material. |
| [bmvc-artifact](skills/bmvc-artifact/) | Use when preparing an anonymous review artifact and a later public release for BMVC. |
| [bmvc-submission](skills/bmvc-submission/) | Use when auditing a BMVC manuscript before upload. Checks the live call, the template, and anonymity. |
| [bmvc-review-process](skills/bmvc-review-process/) | Use when reading BMVC reviews before any rewrite. Does not draft the response. |
| [bmvc-author-response](skills/bmvc-author-response/) | Use when writing the BMVC author response or revision. Stays inside the live limit and does not add a new claim. |
| [bmvc-camera-ready](skills/bmvc-camera-ready/) | Use after acceptance at BMVC to restore names and apply only the edits the response promised. |
| [bmvc-oral](skills/bmvc-oral/) | Use when cutting an accepted BMVC paper into the assigned talk slot. |
| [bmvc-poster](skills/bmvc-poster/) | Use when laying out a BMVC poster. Confirms the board before choosing a size. |

## Install

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/bmvc/skills/* ~/.claude/skills/
cp -R packs/bmvc/skills/* ~/.agents/skills/
cp -R packs/bmvc/skills/* ~/.gemini/config/skills/
```

Claude Code reads `~/.claude/skills/`. Codex reads `~/.agents/skills/`. Antigravity reads `~/.gemini/config/skills/`. Restart the session.
