# ismb-artifact

Use when releasing the software, models or web resource behind an ISMB paper for others to use after review: licence, versioned archive, maintenance. Does not apply for a badge.

Venue: **ISMB** (Bioinformatics and computational biology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ismb-artifact/` | `~/.claude/skills/ismb-artifact/` |
| Codex | `.agents/skills/ismb-artifact/` | `~/.agents/skills/ismb-artifact/` |
| Antigravity | `.agents/skills/ismb-artifact/` | `~/.gemini/config/skills/ismb-artifact/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ismb/skills/ismb-artifact ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ismb/skills/ismb-artifact ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ismb/skills/ismb-artifact ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.iscb.org/ismbeccb2027/call-for-submissions/proceedings and to follow that page when they disagree.
