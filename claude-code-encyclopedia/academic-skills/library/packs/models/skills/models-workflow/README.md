# models-workflow

Use when planning a MODELS 2027 paper from the 12 March abstract through the May response to the 26 July camera-ready. Does not write content.

Venue: **MODELS** (Model-driven engineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/models-workflow/` | `~/.claude/skills/models-workflow/` |
| Codex | `.agents/skills/models-workflow/` | `~/.agents/skills/models-workflow/` |
| Antigravity | `.agents/skills/models-workflow/` | `~/.gemini/config/skills/models-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/models/skills/models-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/models/skills/models-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/models/skills/models-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/models-2027/models-2027-research-papers and to follow that page when they disagree.
