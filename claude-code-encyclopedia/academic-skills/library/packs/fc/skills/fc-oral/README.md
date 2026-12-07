# fc-oral

Use when building or rehearsing a talk for Financial Cryptography, a mixed research and practitioner audience. Suggests structure and timing from past programs. Does not make slides or state an unpublished slot length.

Venue: **Financial Cryptography** (Financial cryptography and data security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fc-oral/` | `~/.claude/skills/fc-oral/` |
| Codex | `.agents/skills/fc-oral/` | `~/.agents/skills/fc-oral/` |
| Antigravity | `.agents/skills/fc-oral/` | `~/.gemini/config/skills/fc-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fc/skills/fc-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fc/skills/fc-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fc/skills/fc-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://fc27.ifca.ai/cfp.html and to follow that page when they disagree.
