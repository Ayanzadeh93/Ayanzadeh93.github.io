# fc-review-process

Use when explaining how Financial Cryptography judges papers, what the outcomes can be, or how to act on an FC decision letter. Reports only published facts plus labelled advice. Does not predict a decision.

Venue: **Financial Cryptography** (Financial cryptography and data security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fc-review-process/` | `~/.claude/skills/fc-review-process/` |
| Codex | `.agents/skills/fc-review-process/` | `~/.agents/skills/fc-review-process/` |
| Antigravity | `.agents/skills/fc-review-process/` | `~/.gemini/config/skills/fc-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fc/skills/fc-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fc/skills/fc-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fc/skills/fc-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://fc27.ifca.ai/cfp.html and to follow that page when they disagree.
