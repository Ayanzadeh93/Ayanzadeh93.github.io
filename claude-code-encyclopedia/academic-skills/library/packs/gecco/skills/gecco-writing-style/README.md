# gecco-writing-style

Use when writing GECCO prose about algorithms: state the mechanism, why it should work, what budget and what statistics show it, in 8 pages. Does not format.

Venue: **GECCO** (Evolutionary computation).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/gecco-writing-style/` | `~/.claude/skills/gecco-writing-style/` |
| Codex | `.agents/skills/gecco-writing-style/` | `~/.agents/skills/gecco-writing-style/` |
| Antigravity | `.agents/skills/gecco-writing-style/` | `~/.gemini/config/skills/gecco-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/gecco/skills/gecco-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/gecco/skills/gecco-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/gecco/skills/gecco-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://gecco-2027.sigevo.org/Call-for-Papers and to follow that page when they disagree.
