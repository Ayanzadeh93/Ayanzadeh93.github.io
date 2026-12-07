# saner-review-process

Use when explaining SANER review: PC size per paper, scored criteria, desk-rejection causes, anonymity period, and what happens after the decision. Does not guess scores.

Venue: **SANER** (Software analysis, evolution and reengineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/saner-review-process/` | `~/.claude/skills/saner-review-process/` |
| Codex | `.agents/skills/saner-review-process/` | `~/.agents/skills/saner-review-process/` |
| Antigravity | `.agents/skills/saner-review-process/` | `~/.gemini/config/skills/saner-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/saner/skills/saner-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/saner/skills/saner-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/saner/skills/saner-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/saner-2027/saner-2027-papers and to follow that page when they disagree.
