# ease-submission

Use when auditing an EASE paper for EasyChair: track, page counts, acmConference line, anonymity, open science, standards checklist, human participants. Does not edit.

Venue: **EASE** (Empirical software engineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ease-submission/` | `~/.claude/skills/ease-submission/` |
| Codex | `.agents/skills/ease-submission/` | `~/.agents/skills/ease-submission/` |
| Antigravity | `.agents/skills/ease-submission/` | `~/.gemini/config/skills/ease-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ease/skills/ease-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ease/skills/ease-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ease/skills/ease-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/ease-2027/ease-2027-papers and to follow that page when they disagree.
