# mobisys-topic-selection

Use when deciding whether work belongs at MobiSys, and whether it is a full paper, an Emerging Ideas paper, a poster, or a demo. Tests for a working mobile system. Does not prepare files.

Venue: **MobiSys** (Mobile systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mobisys-topic-selection/` | `~/.claude/skills/mobisys-topic-selection/` |
| Codex | `.agents/skills/mobisys-topic-selection/` | `~/.agents/skills/mobisys-topic-selection/` |
| Antigravity | `.agents/skills/mobisys-topic-selection/` | `~/.gemini/config/skills/mobisys-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mobisys/skills/mobisys-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mobisys/skills/mobisys-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mobisys/skills/mobisys-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.sigmobile.org/mobisys/2027/call_for_papers/ and to follow that page when they disagree.
