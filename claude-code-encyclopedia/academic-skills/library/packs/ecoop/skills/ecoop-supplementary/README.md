# ecoop-supplementary

Use when preparing ECOOP supplementary material and planning the cut from an unlimited submission to 25 LIPIcs pages. Anonymous, self-explaining, worth opening. Does not package for evaluation.

Venue: **ECOOP** (Programming languages and systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ecoop-supplementary/` | `~/.claude/skills/ecoop-supplementary/` |
| Codex | `.agents/skills/ecoop-supplementary/` | `~/.agents/skills/ecoop-supplementary/` |
| Antigravity | `.agents/skills/ecoop-supplementary/` | `~/.gemini/config/skills/ecoop-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ecoop/skills/ecoop-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ecoop/skills/ecoop-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ecoop/skills/ecoop-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.ecoop.org/track/ecoop-2027-technical-papers and to follow that page when they disagree.
