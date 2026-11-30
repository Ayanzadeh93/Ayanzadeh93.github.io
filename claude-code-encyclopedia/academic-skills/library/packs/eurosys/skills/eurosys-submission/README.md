# eurosys-submission

Use when auditing a EuroSys PDF and HotCRP entry: 12 pages, block size, 10-point type, anonymity, preprint name, AI disclosure, per-author limit. Does not edit the paper.

Venue: **EuroSys** (Computer systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/eurosys-submission/` | `~/.claude/skills/eurosys-submission/` |
| Codex | `.agents/skills/eurosys-submission/` | `~/.agents/skills/eurosys-submission/` |
| Antigravity | `.agents/skills/eurosys-submission/` | `~/.gemini/config/skills/eurosys-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/eurosys/skills/eurosys-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/eurosys/skills/eurosys-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/eurosys/skills/eurosys-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.eurosys.org/cfp.html and to follow that page when they disagree.
