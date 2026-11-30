# cikm-oral

Use when preparing a CIKM talk. Uses the published 2026 times of 15, 10, and 7 minutes including questions and speaks to three communities. Does not design the poster.

Venue: **CIKM** (Information and knowledge management).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cikm-oral/` | `~/.claude/skills/cikm-oral/` |
| Codex | `.agents/skills/cikm-oral/` | `~/.agents/skills/cikm-oral/` |
| Antigravity | `.agents/skills/cikm-oral/` | `~/.gemini/config/skills/cikm-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cikm/skills/cikm-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cikm/skills/cikm-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cikm/skills/cikm-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://cikm2026.diag.uniroma1.it/full-research-papers/ and to follow that page when they disagree.
