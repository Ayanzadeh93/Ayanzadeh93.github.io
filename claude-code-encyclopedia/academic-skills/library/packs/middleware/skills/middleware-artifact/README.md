# middleware-artifact

Use when preparing anonymous links for Middleware review or the Artifact Availability evaluation after acceptance. Makes a distributed system runnable by one person. Does not change the claims.

Venue: **Middleware** (Middleware and distributed systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/middleware-artifact/` | `~/.claude/skills/middleware-artifact/` |
| Codex | `.agents/skills/middleware-artifact/` | `~/.agents/skills/middleware-artifact/` |
| Antigravity | `.agents/skills/middleware-artifact/` | `~/.gemini/config/skills/middleware-artifact/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/middleware/skills/middleware-artifact ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/middleware/skills/middleware-artifact ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/middleware/skills/middleware-artifact ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://middleware-conf.github.io/2027/call-for-papers/ and to follow that page when they disagree.
