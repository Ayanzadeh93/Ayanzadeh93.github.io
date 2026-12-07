# icpc-poster

Use when an ICPC author wants a poster or a handout for a hallway or demo conversation. Does not assume ICPC 2027 has a poster session or a board size.

Venue: **ICPC** (Program comprehension).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icpc-poster/` | `~/.claude/skills/icpc-poster/` |
| Codex | `.agents/skills/icpc-poster/` | `~/.agents/skills/icpc-poster/` |
| Antigravity | `.agents/skills/icpc-poster/` | `~/.gemini/config/skills/icpc-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icpc/skills/icpc-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icpc/skills/icpc-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icpc/skills/icpc-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/icpc-2027/icpc-2027-research-track and to follow that page when they disagree.
