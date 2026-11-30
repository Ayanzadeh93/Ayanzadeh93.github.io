# mobisys-oral

Use when preparing a MobiSys talk, pitch video, or Emerging Ideas session. Built around something that moves and may fail on stage. Does not prepare the poster.

Venue: **MobiSys** (Mobile systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mobisys-oral/` | `~/.claude/skills/mobisys-oral/` |
| Codex | `.agents/skills/mobisys-oral/` | `~/.agents/skills/mobisys-oral/` |
| Antigravity | `.agents/skills/mobisys-oral/` | `~/.gemini/config/skills/mobisys-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mobisys/skills/mobisys-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mobisys/skills/mobisys-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mobisys/skills/mobisys-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.sigmobile.org/mobisys/2027/call_for_papers/ and to follow that page when they disagree.
