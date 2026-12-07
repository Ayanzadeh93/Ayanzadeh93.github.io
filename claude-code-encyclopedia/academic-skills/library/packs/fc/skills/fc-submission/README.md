# fc-submission

Use when auditing a Financial Cryptography PDF and web form before upload: category page limit, title prefix, LNCS format, anonymity, appendices, ethics text and conflicts. Reports problems. Does not edit or upload.

Venue: **Financial Cryptography** (Financial cryptography and data security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fc-submission/` | `~/.claude/skills/fc-submission/` |
| Codex | `.agents/skills/fc-submission/` | `~/.agents/skills/fc-submission/` |
| Antigravity | `.agents/skills/fc-submission/` | `~/.gemini/config/skills/fc-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fc/skills/fc-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fc/skills/fc-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fc/skills/fc-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://fc27.ifca.ai/cfp.html and to follow that page when they disagree.
