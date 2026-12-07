# fc-poster

Use when preparing a Financial Cryptography poster after an invitation, or explaining how FC posters are selected. Plans content and layout. Does not assume a size or accept direct poster submissions.

Venue: **Financial Cryptography** (Financial cryptography and data security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fc-poster/` | `~/.claude/skills/fc-poster/` |
| Codex | `.agents/skills/fc-poster/` | `~/.agents/skills/fc-poster/` |
| Antigravity | `.agents/skills/fc-poster/` | `~/.gemini/config/skills/fc-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fc/skills/fc-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fc/skills/fc-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fc/skills/fc-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://fc27.ifca.ai/cfp.html and to follow that page when they disagree.
