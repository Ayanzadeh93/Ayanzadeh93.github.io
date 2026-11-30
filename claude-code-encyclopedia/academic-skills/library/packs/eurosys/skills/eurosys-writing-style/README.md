# eurosys-writing-style

Use when writing or tightening EuroSys prose so that a systems reader from another area can follow problem, insight, design, and limits. Places AI disclosure. Does not cut to length.

Venue: **EuroSys** (Computer systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/eurosys-writing-style/` | `~/.claude/skills/eurosys-writing-style/` |
| Codex | `.agents/skills/eurosys-writing-style/` | `~/.agents/skills/eurosys-writing-style/` |
| Antigravity | `.agents/skills/eurosys-writing-style/` | `~/.gemini/config/skills/eurosys-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/eurosys/skills/eurosys-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/eurosys/skills/eurosys-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/eurosys/skills/eurosys-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.eurosys.org/cfp.html and to follow that page when they disagree.
