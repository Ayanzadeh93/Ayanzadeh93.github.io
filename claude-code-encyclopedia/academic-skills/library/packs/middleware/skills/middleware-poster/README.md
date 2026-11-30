# middleware-poster

Use when a Middleware poster or demo is planned. The call says the program has posters and demonstrations, with no rules published yet. Does not cover talks.

Venue: **Middleware** (Middleware and distributed systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/middleware-poster/` | `~/.claude/skills/middleware-poster/` |
| Codex | `.agents/skills/middleware-poster/` | `~/.agents/skills/middleware-poster/` |
| Antigravity | `.agents/skills/middleware-poster/` | `~/.gemini/config/skills/middleware-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/middleware/skills/middleware-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/middleware/skills/middleware-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/middleware/skills/middleware-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://middleware-conf.github.io/2027/call-for-papers/ and to follow that page when they disagree.
