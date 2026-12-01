# ches-camera-ready

Use after TCHES acceptance or a minor revision: shepherd, extra page, names, binding author list, AI disclosure, publication-ready typesetting, presence in Cancún. Does not add science.

Venue: **CHES** (Cryptographic hardware and embedded systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ches-camera-ready/` | `~/.claude/skills/ches-camera-ready/` |
| Codex | `.agents/skills/ches-camera-ready/` | `~/.agents/skills/ches-camera-ready/` |
| Antigravity | `.agents/skills/ches-camera-ready/` | `~/.gemini/config/skills/ches-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ches/skills/ches-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ches/skills/ches-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ches/skills/ches-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://ches.iacr.org/2027/callforpapers.php and to follow that page when they disagree.
