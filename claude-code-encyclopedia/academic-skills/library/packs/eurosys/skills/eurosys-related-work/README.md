# eurosys-related-work

Use when positioning a EuroSys paper against systems from several areas, handling your own work, workshop versions, and papers under review. Does not run baselines.

Venue: **EuroSys** (Computer systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/eurosys-related-work/` | `~/.claude/skills/eurosys-related-work/` |
| Codex | `.agents/skills/eurosys-related-work/` | `~/.agents/skills/eurosys-related-work/` |
| Antigravity | `.agents/skills/eurosys-related-work/` | `~/.gemini/config/skills/eurosys-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/eurosys/skills/eurosys-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/eurosys/skills/eurosys-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/eurosys/skills/eurosys-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.eurosys.org/cfp.html and to follow that page when they disagree.
