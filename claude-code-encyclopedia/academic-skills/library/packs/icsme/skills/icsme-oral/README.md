# icsme-oral

Use when preparing the ICSME conference presentation of an accepted paper: structure around a real change, demo safety, timing and questions. Does not make slide files.

Venue: **ICSME** (Software maintenance and evolution).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icsme-oral/` | `~/.claude/skills/icsme-oral/` |
| Codex | `.agents/skills/icsme-oral/` | `~/.agents/skills/icsme-oral/` |
| Antigravity | `.agents/skills/icsme-oral/` | `~/.gemini/config/skills/icsme-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icsme/skills/icsme-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icsme/skills/icsme-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icsme/skills/icsme-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/icsme-2027/icsme-2027-papers and to follow that page when they disagree.
