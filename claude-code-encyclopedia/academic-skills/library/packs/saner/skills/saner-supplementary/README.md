# saner-supplementary

Use when deciding what accompanies a SANER paper as additional material and what must remain within the 10 pages. Does not evaluate artifacts.

Venue: **SANER** (Software analysis, evolution and reengineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/saner-supplementary/` | `~/.claude/skills/saner-supplementary/` |
| Codex | `.agents/skills/saner-supplementary/` | `~/.agents/skills/saner-supplementary/` |
| Antigravity | `.agents/skills/saner-supplementary/` | `~/.gemini/config/skills/saner-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/saner/skills/saner-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/saner/skills/saner-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/saner/skills/saner-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/saner-2027/saner-2027-papers and to follow that page when they disagree.
