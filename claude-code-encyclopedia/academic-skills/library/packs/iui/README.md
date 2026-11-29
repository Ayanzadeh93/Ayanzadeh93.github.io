# IUI skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

The claim needs both an intelligent system and a person using it. A model with no user study, and no honest statement that there was none, is a weak IUI paper.

Call: https://iui.acm.org/

| Skill | What it does |
|---|---|
| [iui-topic-selection](skills/iui-topic-selection/) | Use when deciding whether IUI is the right venue. Names the sibling venues and the claim that does not belong here. |
| [iui-workflow](skills/iui-workflow/) | Use when ordering work toward IUI. Hands off to the stage skill instead of writing the paper. |
| [iui-writing-style](skills/iui-writing-style/) | Use when revising prose for IUI. Does not check the PDF page count. |
| [iui-related-work](skills/iui-related-work/) | Use when drafting related work for IUI. Keeps the sibling venues and third-person self-citation. |
| [iui-experiments](skills/iui-experiments/) | Use when choosing evidence for an IUI claim. Does not fill the submission form. |
| [iui-reproducibility](skills/iui-reproducibility/) | Use when recording the split, metric, and command behind an IUI result. |
| [iui-supplementary](skills/iui-supplementary/) | Use when splitting an IUI paper between the main file and extra material. |
| [iui-artifact](skills/iui-artifact/) | Use when preparing an anonymous review artifact and a later public release for IUI. |
| [iui-submission](skills/iui-submission/) | Use when auditing an IUI manuscript before upload. Checks the live call, the template, and anonymity. |
| [iui-review-process](skills/iui-review-process/) | Use when reading IUI reviews before any rewrite. Does not draft the response. |
| [iui-author-response](skills/iui-author-response/) | Use when writing the IUI author response or revision. Stays inside the live limit and does not add a new claim. |
| [iui-camera-ready](skills/iui-camera-ready/) | Use after acceptance at IUI to restore names and apply only the edits the response promised. |
| [iui-oral](skills/iui-oral/) | Use when cutting an accepted IUI paper into the assigned talk slot. |
| [iui-poster](skills/iui-poster/) | Use when laying out an IUI poster. Confirms the board before choosing a size. |

## Install

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/iui/skills/* ~/.claude/skills/
cp -R packs/iui/skills/* ~/.agents/skills/
cp -R packs/iui/skills/* ~/.gemini/config/skills/
```

Claude Code reads `~/.claude/skills/`. Codex reads `~/.agents/skills/`. Antigravity reads `~/.gemini/config/skills/`. Restart the session.
