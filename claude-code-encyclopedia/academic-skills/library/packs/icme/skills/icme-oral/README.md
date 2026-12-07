# icme-oral

Use when preparing an ICME oral presentation in Xiamen: media that plays reliably, one comparison people can judge, and a short story. Does not assume a time slot.

Venue: **ICME** (Multimedia).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icme-oral/` | `~/.claude/skills/icme-oral/` |
| Codex | `.agents/skills/icme-oral/` | `~/.agents/skills/icme-oral/` |
| Antigravity | `.agents/skills/icme-oral/` | `~/.gemini/config/skills/icme-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icme/skills/icme-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icme/skills/icme-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icme/skills/icme-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.ieeeicme.org/authors/initial-author-instructions and to follow that page when they disagree.
