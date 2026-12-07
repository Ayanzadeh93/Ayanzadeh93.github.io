# fc-workflow

Use when scheduling work toward a Financial Cryptography deadline, notification, pre-proceedings version and conference, including disclosure and ethics lead times. Gives an order of work. Does not submit anything.

Venue: **Financial Cryptography** (Financial cryptography and data security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fc-workflow/` | `~/.claude/skills/fc-workflow/` |
| Codex | `.agents/skills/fc-workflow/` | `~/.agents/skills/fc-workflow/` |
| Antigravity | `.agents/skills/fc-workflow/` | `~/.gemini/config/skills/fc-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fc/skills/fc-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fc/skills/fc-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fc/skills/fc-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://fc27.ifca.ai/cfp.html and to follow that page when they disagree.
