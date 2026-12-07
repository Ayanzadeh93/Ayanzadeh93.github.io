# aamas-workflow

Use when planning an AAMAS submission or running the days left in the 2027 cycle: OpenReview accounts, abstract, reciprocal reviewer, paper, rebuttal, camera-ready. Sets order and owners. Does not write text.

Venue: **AAMAS** (Autonomous agents and multiagent systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/aamas-workflow/` | `~/.claude/skills/aamas-workflow/` |
| Codex | `.agents/skills/aamas-workflow/` | `~/.agents/skills/aamas-workflow/` |
| Antigravity | `.agents/skills/aamas-workflow/` | `~/.gemini/config/skills/aamas-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/aamas/skills/aamas-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/aamas/skills/aamas-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/aamas/skills/aamas-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://warwick.ac.uk/fac/sci/dcs/aamas2027/calls/call-for-main-track/ and to follow that page when they disagree.
