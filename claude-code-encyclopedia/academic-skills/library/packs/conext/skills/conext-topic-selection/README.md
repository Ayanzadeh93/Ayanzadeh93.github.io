# conext-topic-selection

Use when deciding whether work belongs at CoNEXT, as a long or short paper, and at which of the two PACMNET deadlines. Tests the networking message. Does not write or format the paper.

Venue: **CoNEXT** (Networking).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/conext-topic-selection/` | `~/.claude/skills/conext-topic-selection/` |
| Codex | `.agents/skills/conext-topic-selection/` | `~/.agents/skills/conext-topic-selection/` |
| Antigravity | `.agents/skills/conext-topic-selection/` | `~/.gemini/config/skills/conext-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/conext/skills/conext-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/conext/skills/conext-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/conext/skills/conext-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conferences.sigcomm.org/co-next/2027/#!/cfp and to follow that page when they disagree.
