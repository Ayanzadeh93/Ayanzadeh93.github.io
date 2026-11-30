# eurosys-reproducibility

Use when setting up run records, machine descriptions, and result lineage for a EuroSys paper, so that a two-day response or a revision can be answered. Does not package the artifact.

Venue: **EuroSys** (Computer systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/eurosys-reproducibility/` | `~/.claude/skills/eurosys-reproducibility/` |
| Codex | `.agents/skills/eurosys-reproducibility/` | `~/.agents/skills/eurosys-reproducibility/` |
| Antigravity | `.agents/skills/eurosys-reproducibility/` | `~/.gemini/config/skills/eurosys-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/eurosys/skills/eurosys-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/eurosys/skills/eurosys-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/eurosys/skills/eurosys-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.eurosys.org/cfp.html and to follow that page when they disagree.
