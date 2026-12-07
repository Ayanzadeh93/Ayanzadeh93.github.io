# models-submission

Use when checking a MODELS 2027 PDF before EasyChair upload: 10 plus 2 pages, IEEE US Letter, room left for authors, anonymity for Foundations only. Does not edit.

Venue: **MODELS** (Model-driven engineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/models-submission/` | `~/.claude/skills/models-submission/` |
| Codex | `.agents/skills/models-submission/` | `~/.agents/skills/models-submission/` |
| Antigravity | `.agents/skills/models-submission/` | `~/.gemini/config/skills/models-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/models/skills/models-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/models/skills/models-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/models/skills/models-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/models-2027/models-2027-research-papers and to follow that page when they disagree.
