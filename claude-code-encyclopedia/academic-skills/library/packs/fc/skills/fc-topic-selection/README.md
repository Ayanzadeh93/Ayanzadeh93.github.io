# fc-topic-selection

Use when judging whether a security, cryptography, blockchain or market-design result suits Financial Cryptography, and as which of its three paper categories. Compares neighbouring venues. Does not draft the paper.

Venue: **Financial Cryptography** (Financial cryptography and data security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/fc-topic-selection/` | `~/.claude/skills/fc-topic-selection/` |
| Codex | `.agents/skills/fc-topic-selection/` | `~/.agents/skills/fc-topic-selection/` |
| Antigravity | `.agents/skills/fc-topic-selection/` | `~/.gemini/config/skills/fc-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/fc/skills/fc-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/fc/skills/fc-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/fc/skills/fc-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://fc27.ifca.ai/cfp.html and to follow that page when they disagree.
