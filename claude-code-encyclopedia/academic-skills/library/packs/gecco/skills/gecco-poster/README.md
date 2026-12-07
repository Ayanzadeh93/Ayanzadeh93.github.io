# gecco-poster

Use when presenting a GECCO poster-only or work-in-progress result: show the mechanism, state what is preliminary, and ask for the feedback that decides the full paper. Does not invent sizes.

Venue: **GECCO** (Evolutionary computation).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/gecco-poster/` | `~/.claude/skills/gecco-poster/` |
| Codex | `.agents/skills/gecco-poster/` | `~/.agents/skills/gecco-poster/` |
| Antigravity | `.agents/skills/gecco-poster/` | `~/.gemini/config/skills/gecco-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/gecco/skills/gecco-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/gecco/skills/gecco-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/gecco/skills/gecco-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://gecco-2027.sigevo.org/Call-for-Papers and to follow that page when they disagree.
