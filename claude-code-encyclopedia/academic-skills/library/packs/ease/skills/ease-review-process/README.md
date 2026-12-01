# ease-review-process

Use when reading EASE reviews that follow empirical standards and five criteria, deciding between dispute, learning, and another track within days. Does not appeal.

Venue: **EASE** (Empirical software engineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ease-review-process/` | `~/.claude/skills/ease-review-process/` |
| Codex | `.agents/skills/ease-review-process/` | `~/.agents/skills/ease-review-process/` |
| Antigravity | `.agents/skills/ease-review-process/` | `~/.gemini/config/skills/ease-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ease/skills/ease-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ease/skills/ease-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ease/skills/ease-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/ease-2027/ease-2027-papers and to follow that page when they disagree.
