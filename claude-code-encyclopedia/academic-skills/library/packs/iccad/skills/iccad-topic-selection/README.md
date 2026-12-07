# iccad-topic-selection

Use when deciding whether an EDA, chip design or hardware-AI result suits ICCAD, which topic group it sits in, and regular paper against other routes. Based on the 2026 call. Does not write.

Venue: **ICCAD** (Electronic design automation).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/iccad-topic-selection/` | `~/.claude/skills/iccad-topic-selection/` |
| Codex | `.agents/skills/iccad-topic-selection/` | `~/.agents/skills/iccad-topic-selection/` |
| Antigravity | `.agents/skills/iccad-topic-selection/` | `~/.gemini/config/skills/iccad-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/iccad/skills/iccad-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/iccad/skills/iccad-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/iccad/skills/iccad-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://iccad.com/2026/authors/call-for-papers and to follow that page when they disagree.
