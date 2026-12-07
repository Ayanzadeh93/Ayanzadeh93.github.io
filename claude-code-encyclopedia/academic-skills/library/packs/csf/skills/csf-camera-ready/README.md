# csf-camera-ready

Use when preparing the final CSF paper after acceptance or shepherding: de-anonymizing, acknowledgments, appendices and finding the publisher instructions. Does not submit rights forms.

Venue: **CSF** (Foundations of computer security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/csf-camera-ready/` | `~/.claude/skills/csf-camera-ready/` |
| Codex | `.agents/skills/csf-camera-ready/` | `~/.agents/skills/csf-camera-ready/` |
| Antigravity | `.agents/skills/csf-camera-ready/` | `~/.gemini/config/skills/csf-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/csf/skills/csf-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/csf/skills/csf-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/csf/skills/csf-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://csf2027.ieee-security.org/cfp.html and to follow that page when they disagree.
