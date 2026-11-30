# recsys-oral

Use when preparing a RecSys talk. Applies the published presenter instructions on advance slides, 16:9, no own laptop, and proxies, and builds around one exposure. Does not make posters.

Venue: **RecSys** (Recommender systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/recsys-oral/` | `~/.claude/skills/recsys-oral/` |
| Codex | `.agents/skills/recsys-oral/` | `~/.agents/skills/recsys-oral/` |
| Antigravity | `.agents/skills/recsys-oral/` | `~/.gemini/config/skills/recsys-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/recsys/skills/recsys-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/recsys/skills/recsys-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/recsys/skills/recsys-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://recsys.acm.org/recsys26/call/ and to follow that page when they disagree.
