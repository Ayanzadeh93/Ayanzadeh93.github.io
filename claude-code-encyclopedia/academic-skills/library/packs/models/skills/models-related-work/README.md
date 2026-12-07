# models-related-work

Use when positioning a MODELS contribution against modeling languages, transformation, tooling and empirical MDE literature, with verified references. Does not search databases for you.

Venue: **MODELS** (Model-driven engineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/models-related-work/` | `~/.claude/skills/models-related-work/` |
| Codex | `.agents/skills/models-related-work/` | `~/.agents/skills/models-related-work/` |
| Antigravity | `.agents/skills/models-related-work/` | `~/.gemini/config/skills/models-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/models/skills/models-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/models/skills/models-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/models/skills/models-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/models-2027/models-2027-research-papers and to follow that page when they disagree.
