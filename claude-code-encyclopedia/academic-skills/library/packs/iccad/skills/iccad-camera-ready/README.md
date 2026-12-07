# iccad-camera-ready

Use after ICCAD acceptance: allowed changes only, six free pages plus references, paid extra pages, ACM eRights and open access charge, registration. 2026 rules. Does not pay anything.

Venue: **ICCAD** (Electronic design automation).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/iccad-camera-ready/` | `~/.claude/skills/iccad-camera-ready/` |
| Codex | `.agents/skills/iccad-camera-ready/` | `~/.agents/skills/iccad-camera-ready/` |
| Antigravity | `.agents/skills/iccad-camera-ready/` | `~/.gemini/config/skills/iccad-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/iccad/skills/iccad-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/iccad/skills/iccad-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/iccad/skills/iccad-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://iccad.com/2026/authors/call-for-papers and to follow that page when they disagree.
