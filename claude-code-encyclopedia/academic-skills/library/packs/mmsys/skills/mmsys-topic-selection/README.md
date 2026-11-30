# mmsys-topic-selection

Use when choosing whether and where in MMSys a piece of multimedia work fits: research, special session, open source and datasets, demo, or doctoral. Tests the system in the media. Does not format files.

Venue: **MMSys** (Multimedia systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mmsys-topic-selection/` | `~/.claude/skills/mmsys-topic-selection/` |
| Codex | `.agents/skills/mmsys-topic-selection/` | `~/.agents/skills/mmsys-topic-selection/` |
| Antigravity | `.agents/skills/mmsys-topic-selection/` | `~/.gemini/config/skills/mmsys-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mmsys/skills/mmsys-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mmsys/skills/mmsys-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mmsys/skills/mmsys-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.acmmmsys.org/research-track.html and to follow that page when they disagree.
