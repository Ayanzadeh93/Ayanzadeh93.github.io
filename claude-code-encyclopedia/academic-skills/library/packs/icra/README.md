# ICRA skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Say what the robot does, in the real world or in a stated simulation. A simulation-only result has to be labeled as simulation. Do not cite unofficial ICRA submission pages.

Call: https://www.ieee-ras.org/

| Skill | What it does |
|---|---|
| [icra-topic-selection](skills/icra-topic-selection/) | Use when deciding whether ICRA is the right venue. Names the sibling venues and the claim that does not belong here. |
| [icra-workflow](skills/icra-workflow/) | Use when ordering work toward ICRA. Hands off to the stage skill instead of writing the paper. |
| [icra-writing-style](skills/icra-writing-style/) | Use when revising prose for ICRA. Does not check the PDF page count. |
| [icra-related-work](skills/icra-related-work/) | Use when drafting related work for ICRA. Keeps the sibling venues and third-person self-citation. |
| [icra-experiments](skills/icra-experiments/) | Use when choosing evidence for an ICRA claim. Does not fill the submission form. |
| [icra-reproducibility](skills/icra-reproducibility/) | Use when recording the split, metric, and command behind an ICRA result. |
| [icra-supplementary](skills/icra-supplementary/) | Use when splitting an ICRA paper between the main file and extra material. |
| [icra-artifact](skills/icra-artifact/) | Use when preparing an anonymous review artifact and a later public release for ICRA. |
| [icra-submission](skills/icra-submission/) | Use when auditing an ICRA manuscript before upload. Checks the live call, the template, and anonymity. |
| [icra-review-process](skills/icra-review-process/) | Use when reading ICRA reviews before any rewrite. Does not draft the response. |
| [icra-author-response](skills/icra-author-response/) | Use when writing the ICRA author response or revision. Stays inside the live limit and does not add a new claim. |
| [icra-camera-ready](skills/icra-camera-ready/) | Use after acceptance at ICRA to restore names and apply only the edits the response promised. |
| [icra-oral](skills/icra-oral/) | Use when cutting an accepted ICRA paper into the assigned talk slot. |
| [icra-poster](skills/icra-poster/) | Use when laying out an ICRA poster. Confirms the board before choosing a size. |

## Install

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/icra/skills/* ~/.claude/skills/
cp -R packs/icra/skills/* ~/.agents/skills/
cp -R packs/icra/skills/* ~/.gemini/config/skills/
```

Claude Code reads `~/.claude/skills/`. Codex reads `~/.agents/skills/`. Antigravity reads `~/.gemini/config/skills/`. Restart the session.
