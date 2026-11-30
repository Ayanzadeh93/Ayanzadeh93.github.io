# conext-camera-ready

Use after CoNEXT acceptance to prepare the PACMNET article. Keeps artifact promises that are checked, restores identity, and completes ACM steps. Does not add findings.

Venue: **CoNEXT** (Networking).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/conext-camera-ready/` | `~/.claude/skills/conext-camera-ready/` |
| Codex | `.agents/skills/conext-camera-ready/` | `~/.agents/skills/conext-camera-ready/` |
| Antigravity | `.agents/skills/conext-camera-ready/` | `~/.gemini/config/skills/conext-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/conext/skills/conext-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/conext/skills/conext-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/conext/skills/conext-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conferences.sigcomm.org/co-next/2027/#!/cfp and to follow that page when they disagree.
