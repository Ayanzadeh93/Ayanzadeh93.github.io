# ismb-poster

Use when preparing an ISMB/ECCB 2027 poster: abstract route, display size, session hours, PDF and short video uploads to the virtual platform. Does not print.

Venue: **ISMB** (Bioinformatics and computational biology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ismb-poster/` | `~/.claude/skills/ismb-poster/` |
| Codex | `.agents/skills/ismb-poster/` | `~/.agents/skills/ismb-poster/` |
| Antigravity | `.agents/skills/ismb-poster/` | `~/.gemini/config/skills/ismb-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ismb/skills/ismb-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ismb/skills/ismb-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ismb/skills/ismb-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.iscb.org/ismbeccb2027/call-for-submissions/proceedings and to follow that page when they disagree.
