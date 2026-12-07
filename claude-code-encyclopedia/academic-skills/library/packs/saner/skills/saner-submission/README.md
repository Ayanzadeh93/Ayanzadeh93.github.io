# saner-submission

Use when auditing a SANER PDF against the 2027 rules: 10 plus 2 pages, IEEEtran 10pt conference, double-anonymous, Data Availability section. Useful as a template for the next edition. Does not edit.

Venue: **SANER** (Software analysis, evolution and reengineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/saner-submission/` | `~/.claude/skills/saner-submission/` |
| Codex | `.agents/skills/saner-submission/` | `~/.agents/skills/saner-submission/` |
| Antigravity | `.agents/skills/saner-submission/` | `~/.gemini/config/skills/saner-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/saner/skills/saner-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/saner/skills/saner-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/saner/skills/saner-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/saner-2027/saner-2027-papers and to follow that page when they disagree.
