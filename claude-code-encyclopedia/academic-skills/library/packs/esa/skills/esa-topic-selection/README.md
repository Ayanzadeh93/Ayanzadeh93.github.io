# esa-topic-selection

Use when deciding whether an algorithms result belongs at ESA and in which of Track A (theory), Track E (engineering and experiments) or Track S (simplicity), or at SODA, SEA, ALENEX, SOSA or ICALP instead. Gives track tests. Does not write.

Venue: **ESA** (Algorithms).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esa-topic-selection/` | `~/.claude/skills/esa-topic-selection/` |
| Codex | `.agents/skills/esa-topic-selection/` | `~/.agents/skills/esa-topic-selection/` |
| Antigravity | `.agents/skills/esa-topic-selection/` | `~/.gemini/config/skills/esa-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esa/skills/esa-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esa/skills/esa-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esa/skills/esa-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://algo-conference.org/2026/esa/ and to follow that page when they disagree.
