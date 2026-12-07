# raid-topic-selection

Use when deciding whether a security result on threats, detection, defence or measurement belongs at RAID, and in what shape, compared with the large security venues and workshops. Does not write the paper.

Venue: **RAID** (Attacks, intrusions and defenses).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/raid-topic-selection/` | `~/.claude/skills/raid-topic-selection/` |
| Codex | `.agents/skills/raid-topic-selection/` | `~/.agents/skills/raid-topic-selection/` |
| Antigravity | `.agents/skills/raid-topic-selection/` | `~/.gemini/config/skills/raid-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/raid/skills/raid-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/raid/skills/raid-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/raid/skills/raid-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://raid2026.org/call.html and to follow that page when they disagree.
