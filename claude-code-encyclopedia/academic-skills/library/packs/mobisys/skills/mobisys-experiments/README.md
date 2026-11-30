# mobisys-experiments

Use when designing MobiSys evaluation on devices, people, places, and energy. Covers leakage across people, thermal effects, and what a short study can claim. Does not record logs.

Venue: **MobiSys** (Mobile systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mobisys-experiments/` | `~/.claude/skills/mobisys-experiments/` |
| Codex | `.agents/skills/mobisys-experiments/` | `~/.agents/skills/mobisys-experiments/` |
| Antigravity | `.agents/skills/mobisys-experiments/` | `~/.gemini/config/skills/mobisys-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mobisys/skills/mobisys-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mobisys/skills/mobisys-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mobisys/skills/mobisys-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.sigmobile.org/mobisys/2027/call_for_papers/ and to follow that page when they disagree.
