# middleware-submission

Use when auditing a Middleware PDF and HotCRP entry. Checks the subtitle with type, cycle, and number, 9 point, 12 or 6 counted pages, double anonymity, and the required sections. Does not edit content.

Venue: **Middleware** (Middleware and distributed systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/middleware-submission/` | `~/.claude/skills/middleware-submission/` |
| Codex | `.agents/skills/middleware-submission/` | `~/.agents/skills/middleware-submission/` |
| Antigravity | `.agents/skills/middleware-submission/` | `~/.gemini/config/skills/middleware-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/middleware/skills/middleware-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/middleware/skills/middleware-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/middleware/skills/middleware-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://middleware-conf.github.io/2027/call-for-papers/ and to follow that page when they disagree.
