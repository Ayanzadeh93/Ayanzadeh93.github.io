# models-writing-style

Use when writing a MODELS paper: running example, readable metamodel figures, precise semantics, rules a reader can apply by hand. Does not check page format.

Venue: **MODELS** (Model-driven engineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/models-writing-style/` | `~/.claude/skills/models-writing-style/` |
| Codex | `.agents/skills/models-writing-style/` | `~/.agents/skills/models-writing-style/` |
| Antigravity | `.agents/skills/models-writing-style/` | `~/.gemini/config/skills/models-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/models/skills/models-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/models/skills/models-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/models/skills/models-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/models-2027/models-2027-research-papers and to follow that page when they disagree.
