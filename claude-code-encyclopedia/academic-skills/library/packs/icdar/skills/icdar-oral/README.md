# icdar-oral

Use when preparing an ICDAR talk: in-person duty, no-show rules, showing document images legibly on screen, competition and journal track talks. Does not make the deck.

Venue: **ICDAR** (Document analysis and recognition).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icdar-oral/` | `~/.claude/skills/icdar-oral/` |
| Codex | `.agents/skills/icdar-oral/` | `~/.agents/skills/icdar-oral/` |
| Antigravity | `.agents/skills/icdar-oral/` | `~/.gemini/config/skills/icdar-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icdar/skills/icdar-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icdar/skills/icdar-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icdar/skills/icdar-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://icdar2027.org/call-for-papers and to follow that page when they disagree.
