# sigcse-topic-selection

Use when choosing among the SIGCSE Technical Symposium tracks, computing education research, experience reports and tools, position and curricula initiative, or poster, for teaching work. Does not draft.

Venue: **SIGCSE** (Computing education).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sigcse-topic-selection/` | `~/.claude/skills/sigcse-topic-selection/` |
| Codex | `.agents/skills/sigcse-topic-selection/` | `~/.agents/skills/sigcse-topic-selection/` |
| Antigravity | `.agents/skills/sigcse-topic-selection/` | `~/.gemini/config/skills/sigcse-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sigcse/skills/sigcse-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sigcse/skills/sigcse-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sigcse/skills/sigcse-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.sigcse-ts.acm.org/track/sigcse-ts-2027-Papers-1 and to follow that page when they disagree.
