# mobisys-submission

Use when auditing a MobiSys manuscript and HotCRP form. Checks that names ARE present, 12 pages, column and line limits, title prefix, generated text, ethics certification, and typed conflicts. Does not edit prose.

Venue: **MobiSys** (Mobile systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mobisys-submission/` | `~/.claude/skills/mobisys-submission/` |
| Codex | `.agents/skills/mobisys-submission/` | `~/.agents/skills/mobisys-submission/` |
| Antigravity | `.agents/skills/mobisys-submission/` | `~/.gemini/config/skills/mobisys-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mobisys/skills/mobisys-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mobisys/skills/mobisys-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mobisys/skills/mobisys-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.sigmobile.org/mobisys/2027/call_for_papers/ and to follow that page when they disagree.
