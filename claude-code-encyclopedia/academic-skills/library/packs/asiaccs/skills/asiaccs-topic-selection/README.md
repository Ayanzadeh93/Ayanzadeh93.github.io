# asiaccs-topic-selection

Use when deciding whether security work fits AsiaCCS, in which of seven tracks, and as regular or SoK paper. Tests for a real-world security claim. Does not check format.

Venue: **AsiaCCS** (Computer and communications security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/asiaccs-topic-selection/` | `~/.claude/skills/asiaccs-topic-selection/` |
| Codex | `.agents/skills/asiaccs-topic-selection/` | `~/.agents/skills/asiaccs-topic-selection/` |
| Antigravity | `.agents/skills/asiaccs-topic-selection/` | `~/.gemini/config/skills/asiaccs-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/asiaccs/skills/asiaccs-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/asiaccs/skills/asiaccs-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/asiaccs/skills/asiaccs-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://asiaccs2027.cityu.edu.mo/call-for-papers/ and to follow that page when they disagree.
