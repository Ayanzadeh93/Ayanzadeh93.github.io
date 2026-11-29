# MICCAI skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

The data are medical or surgical images, or the claim is about a clinical procedure. A natural-image benchmark is not a MICCAI contribution by itself. Do not invent clinical outcomes.

Call: https://conferences.miccai.org/2026/en/PAPER-SUBMISSION-GUIDELINES.html

| Skill | What it does |
|---|---|
| [miccai-topic-selection](skills/miccai-topic-selection/) | Use when deciding whether MICCAI is the right venue. Names the sibling venues and the claim that does not belong here. |
| [miccai-workflow](skills/miccai-workflow/) | Use when ordering work toward MICCAI. Hands off to the stage skill instead of writing the paper. |
| [miccai-writing-style](skills/miccai-writing-style/) | Use when revising prose for MICCAI. Does not check the PDF page count. |
| [miccai-related-work](skills/miccai-related-work/) | Use when drafting related work for MICCAI. Keeps the sibling venues and third-person self-citation. |
| [miccai-experiments](skills/miccai-experiments/) | Use when choosing evidence for a MICCAI claim. Does not fill the submission form. |
| [miccai-reproducibility](skills/miccai-reproducibility/) | Use when recording the split, metric, and command behind a MICCAI result. |
| [miccai-supplementary](skills/miccai-supplementary/) | Use when splitting a MICCAI paper between the main file and extra material. |
| [miccai-artifact](skills/miccai-artifact/) | Use when preparing an anonymous review artifact and a later public release for MICCAI. |
| [miccai-submission](skills/miccai-submission/) | Use when auditing a MICCAI manuscript before upload. Checks the live call, the template, and anonymity. |
| [miccai-review-process](skills/miccai-review-process/) | Use when reading MICCAI reviews before any rewrite. Does not draft the response. |
| [miccai-author-response](skills/miccai-author-response/) | Use when writing the MICCAI author response or revision. Stays inside the live limit and does not add a new claim. |
| [miccai-camera-ready](skills/miccai-camera-ready/) | Use after acceptance at MICCAI to restore names and apply only the edits the response promised. |
| [miccai-oral](skills/miccai-oral/) | Use when cutting an accepted MICCAI paper into the assigned talk slot. |
| [miccai-poster](skills/miccai-poster/) | Use when laying out a MICCAI poster. Confirms the board before choosing a size. |

## Install

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/miccai/skills/* ~/.claude/skills/
cp -R packs/miccai/skills/* ~/.agents/skills/
cp -R packs/miccai/skills/* ~/.gemini/config/skills/
```

Claude Code reads `~/.claude/skills/`. Codex reads `~/.agents/skills/`. Antigravity reads `~/.gemini/config/skills/`. Restart the session.
