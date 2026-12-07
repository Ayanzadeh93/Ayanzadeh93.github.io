# aamas-related-work

Use when positioning an AAMAS paper against agent literature, handling self-citation under double-blind review, concurrent preprints, and the dual-submission and thin-slicing rules. Does not run searches for you.

Venue: **AAMAS** (Autonomous agents and multiagent systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/aamas-related-work/` | `~/.claude/skills/aamas-related-work/` |
| Codex | `.agents/skills/aamas-related-work/` | `~/.agents/skills/aamas-related-work/` |
| Antigravity | `.agents/skills/aamas-related-work/` | `~/.gemini/config/skills/aamas-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/aamas/skills/aamas-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/aamas/skills/aamas-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/aamas/skills/aamas-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://warwick.ac.uk/fac/sci/dcs/aamas2027/calls/call-for-main-track/ and to follow that page when they disagree.
