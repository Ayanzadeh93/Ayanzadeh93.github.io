# aamas-reproducibility

Use when making AAMAS results repeatable by a reviewer or later reader: environments, seeds, interaction logs, model versions, proofs, and disclosure of AI assistance in method design. Does not package the release.

Venue: **AAMAS** (Autonomous agents and multiagent systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/aamas-reproducibility/` | `~/.claude/skills/aamas-reproducibility/` |
| Codex | `.agents/skills/aamas-reproducibility/` | `~/.agents/skills/aamas-reproducibility/` |
| Antigravity | `.agents/skills/aamas-reproducibility/` | `~/.gemini/config/skills/aamas-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/aamas/skills/aamas-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/aamas/skills/aamas-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/aamas/skills/aamas-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://warwick.ac.uk/fac/sci/dcs/aamas2027/calls/call-for-main-track/ and to follow that page when they disagree.
