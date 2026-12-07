# aamas-poster

Use when designing an AAMAS poster or a demonstration station: a readable claim, the interaction diagram, one result, setup requests and QR links to the public supplement. Does not assume dimensions.

Venue: **AAMAS** (Autonomous agents and multiagent systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/aamas-poster/` | `~/.claude/skills/aamas-poster/` |
| Codex | `.agents/skills/aamas-poster/` | `~/.agents/skills/aamas-poster/` |
| Antigravity | `.agents/skills/aamas-poster/` | `~/.gemini/config/skills/aamas-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/aamas/skills/aamas-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/aamas/skills/aamas-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/aamas/skills/aamas-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://warwick.ac.uk/fac/sci/dcs/aamas2027/calls/call-for-main-track/ and to follow that page when they disagree.
