# acsac-submission

Use when auditing an ACSAC PDF and form. Checks IEEEtran conference compsoc on US letter, 11 plus 5 pages, the LLM statement, R+R prefix, anonymity, and exact conflicts. Does not edit prose.

Venue: **ACSAC** (Applied computer security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/acsac-submission/` | `~/.claude/skills/acsac-submission/` |
| Codex | `.agents/skills/acsac-submission/` | `~/.agents/skills/acsac-submission/` |
| Antigravity | `.agents/skills/acsac-submission/` | `~/.gemini/config/skills/acsac-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/acsac/skills/acsac-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/acsac/skills/acsac-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/acsac/skills/acsac-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.acsac.org/2026/submissions/papers/ and to follow that page when they disagree.
