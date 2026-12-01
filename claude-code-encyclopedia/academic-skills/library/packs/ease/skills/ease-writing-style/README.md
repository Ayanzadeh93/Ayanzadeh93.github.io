# ease-writing-style

Use when writing EASE papers that state design, deviation, and limits plainly, separate observation from interpretation, and fit the attributes of the matching empirical standard. Does not analyze.

Venue: **EASE** (Empirical software engineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ease-writing-style/` | `~/.claude/skills/ease-writing-style/` |
| Codex | `.agents/skills/ease-writing-style/` | `~/.agents/skills/ease-writing-style/` |
| Antigravity | `.agents/skills/ease-writing-style/` | `~/.gemini/config/skills/ease-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ease/skills/ease-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ease/skills/ease-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ease/skills/ease-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/ease-2027/ease-2027-papers and to follow that page when they disagree.
