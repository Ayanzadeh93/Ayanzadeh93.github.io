# eurosys-camera-ready

Use after a tentative EuroSys accept: shepherding, names restored, AI disclosure kept, artifact badges, ACM open access fees, ORCID. Does not extend the paper.

Venue: **EuroSys** (Computer systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/eurosys-camera-ready/` | `~/.claude/skills/eurosys-camera-ready/` |
| Codex | `.agents/skills/eurosys-camera-ready/` | `~/.agents/skills/eurosys-camera-ready/` |
| Antigravity | `.agents/skills/eurosys-camera-ready/` | `~/.gemini/config/skills/eurosys-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/eurosys/skills/eurosys-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/eurosys/skills/eurosys-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/eurosys/skills/eurosys-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.eurosys.org/cfp.html and to follow that page when they disagree.
