# eurosp-camera-ready

Use when preparing the accepted EuroS&P paper: shepherd changes, tentative 15 April date, restoring names, final data availability and presentation duties. Does not file publisher forms.

Venue: **EuroS&P** (Security and privacy).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/eurosp-camera-ready/` | `~/.claude/skills/eurosp-camera-ready/` |
| Codex | `.agents/skills/eurosp-camera-ready/` | `~/.agents/skills/eurosp-camera-ready/` |
| Antigravity | `.agents/skills/eurosp-camera-ready/` | `~/.gemini/config/skills/eurosp-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/eurosp/skills/eurosp-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/eurosp/skills/eurosp-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/eurosp/skills/eurosp-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.ieee-security.org/TC/EuroSP2027/cfp.html and to follow that page when they disagree.
