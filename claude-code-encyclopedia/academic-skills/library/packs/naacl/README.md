# NAACL skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Do not upload the PDF to NAACL first. ARR reviews it. NAACL is the commitment. Run packs/arr/skills/arr-submission before this pack's submission skill.

Call: https://aclrollingreview.org/cfp

| Skill | What it does |
|---|---|
| [naacl-topic-selection](skills/naacl-topic-selection/) | Use when deciding whether NAACL is the right venue. Names the sibling venues and the claim that does not belong here. |
| [naacl-workflow](skills/naacl-workflow/) | Use when ordering work toward NAACL. Hands off to the stage skill instead of writing the paper. |
| [naacl-writing-style](skills/naacl-writing-style/) | Use when revising prose for NAACL. Does not check the PDF page count. |
| [naacl-related-work](skills/naacl-related-work/) | Use when drafting related work for NAACL. Keeps the sibling venues and third-person self-citation. |
| [naacl-experiments](skills/naacl-experiments/) | Use when choosing evidence for a NAACL claim. Does not fill the submission form. |
| [naacl-reproducibility](skills/naacl-reproducibility/) | Use when recording the split, metric, and command behind a NAACL result. |
| [naacl-supplementary](skills/naacl-supplementary/) | Use when splitting a NAACL paper between the main file and extra material. |
| [naacl-artifact](skills/naacl-artifact/) | Use when preparing an anonymous review artifact and a later public release for NAACL. |
| [naacl-submission](skills/naacl-submission/) | Use when auditing a NAACL manuscript before upload. Checks the live call, the template, and anonymity. |
| [naacl-commitment](skills/naacl-commitment/) | Use when committing an already reviewed ARR paper to NAACL. Checks the commitment form. Does not replace arr-submission. |
| [naacl-review-process](skills/naacl-review-process/) | Use when reading NAACL reviews before any rewrite. Does not draft the response. |
| [naacl-author-response](skills/naacl-author-response/) | Use when writing the NAACL author response or revision. Stays inside the live limit and does not add a new claim. |
| [naacl-camera-ready](skills/naacl-camera-ready/) | Use after acceptance at NAACL to restore names and apply only the edits the response promised. |
| [naacl-oral](skills/naacl-oral/) | Use when cutting an accepted NAACL paper into the assigned talk slot. |
| [naacl-poster](skills/naacl-poster/) | Use when laying out a NAACL poster. Confirms the board before choosing a size. |

## Install

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/naacl/skills/* ~/.claude/skills/
cp -R packs/naacl/skills/* ~/.agents/skills/
cp -R packs/naacl/skills/* ~/.gemini/config/skills/
```

Claude Code reads `~/.claude/skills/`. Codex reads `~/.agents/skills/`. Antigravity reads `~/.gemini/config/skills/`. Restart the session.
