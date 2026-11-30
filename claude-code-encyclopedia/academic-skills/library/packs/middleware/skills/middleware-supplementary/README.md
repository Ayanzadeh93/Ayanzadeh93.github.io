# middleware-supplementary

Use when fitting a Middleware paper into 12 or 6 pages at 9 point. Counts appendices in and references, AI, and ethics sections out, and orders the parts. Does not write them.

Venue: **Middleware** (Middleware and distributed systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/middleware-supplementary/` | `~/.claude/skills/middleware-supplementary/` |
| Codex | `.agents/skills/middleware-supplementary/` | `~/.agents/skills/middleware-supplementary/` |
| Antigravity | `.agents/skills/middleware-supplementary/` | `~/.gemini/config/skills/middleware-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/middleware/skills/middleware-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/middleware/skills/middleware-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/middleware/skills/middleware-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://middleware-conf.github.io/2027/call-for-papers/ and to follow that page when they disagree.
